import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { createHash } from "node:crypto"
import { writeFile } from "node:fs/promises"
import { resolve } from "node:path"
import { pathToFileURL } from "node:url"

const [sourceDirectory, sourceRevision] = process.argv.slice(2)
assert.ok(sourceDirectory, "Serve il percorso del checkout Aria autorizzato")
assert.match(sourceRevision ?? "", /^[a-f0-9]{40}$/u)
const source = resolve(sourceDirectory)
const { actor, answer, csv, fixture, key, request } = await import(
  pathToFileURL(resolve(source, "test/host-fixture.mjs")).href
)

const testEnvironment = { ...process.env }
delete testEnvironment.ARIA_TEST_HOST_ID
const suite = execFileSync(process.execPath, [
  "--test", "--test-reporter=tap", "test/core.test.mjs", "test/host.test.mjs",
], { cwd: source, encoding: "utf8", env: testEnvironment })
const stat = name => Number(suite.match(new RegExp("^# " + name + " (\\d+)$", "m"))?.[1])
const tests = { total: stat("tests"), passed: stat("pass"), failed: stat("fail"), skipped: stat("skipped") }
assert.ok(tests.total > 0)
assert.equal(tests.total, tests.passed)
assert.equal(tests.failed + tests.skipped, 0)

const cleanups = []
const context = { after(callback) { cleanups.push(callback) } }
const command = (operation, input) => ({ version: "aria-notus.host.v1", operation, workId: request.id, input })
const digest = bytes => createHash("sha256").update(bytes).digest("hex")

async function fileDelivery(hostId) {
  const env = fixture(context, hostId)
  try {
    if (hostId === "aria") {
      await env.client.submitTurn({
        turnId: request.id, conversationId: request.conversationId,
        mode: request.mode, text: request.question,
        attachments: [{ resourceId: request.resources[0] }],
      })
    } else {
      await env.client.submit(request)
    }
    await env.core.whenIdle()
    const view = await env.client.view(request.id)
    assert.equal(view.phase, "completed")
    assert.equal(view.agents.length, 1)
    assert.equal(view.agents[0].phase, "completed")
    assert.equal(view.result.files.length, 1)
    const [file] = view.result.files
    const { bytes } = await env.client.file(request.id, { fileId: file.id })
    assert.equal(file.sha256, digest(bytes))
    assert.equal(file.size, bytes.byteLength)
    const calls = { ...env.counts }

    env.core.close()
    env.open()
    const restored = await env.client.file(request.id, { fileId: file.id })
    assert.equal(digest(restored.bytes), file.sha256)
    await env.client.submit(request)
    await env.core.whenIdle()
    assert.deepEqual(env.counts, calls)

    await assert.rejects(env.host.execute(
      { authenticated: true, actor: { ...actor, tenantId: "other" } },
      command("view"),
    ), /work_missing/u)
    const altered = Uint8Array.from(bytes)
    altered[0] ^= 1
    env.files.set(key({ hostId, actor, fileId: file.id }), altered)
    await assert.rejects(env.client.file(request.id, { fileId: file.id }), /file_integrity_failed/u)

    return {
      receipt: { host: hostId, result: view.phase, completedDelegations: 1,
        file: { sha256: file.sha256, bytes: file.size, mediaType: file.mediaType },
        afterReopen: { sha256: digest(restored.bytes), additionalCalls: {
          provider: env.counts.root - calls.root,
          renderer: env.counts.render - calls.render,
          storageWrites: env.counts.save - calls.save,
        } },
        rejection: { crossTenant: "work_missing", alteredFile: "file_integrity_failed" },
      },
      bytes,
    }
  } finally {
    env.core.close()
  }
}

async function exactApproval() {
  let effects = 0
  const hostId = "customer"
  const env = fixture(context, hostId, { decide: input => input.observations.length
    ? answer("Confermato")
    : { kind: "act", calls: [{ tool: "portfolio.write", input: { label: "ordine-demo" } }] },
  })
  try {
    env.core.close()
    env.configuration.tools["portfolio.write"] = {
      effect: "write", validate: input => input,
      execute: () => { effects++; return { status: "ok" } },
    }
    env.configuration.profiles.general.tools.push("portfolio.write")
    env.open()
    await env.client.submit({ ...request, resources: [] })
    await env.core.whenIdle()
    const pending = await env.client.view(request.id)
    assert.equal(pending.phase, "waiting_confirmation")
    const beforeApproval = effects
    assert.equal(beforeApproval, 0)
    const approval = { ...pending.wait, accept: true }
    await assert.rejects(env.host.execute(
      { authenticated: true, actor: { ...actor, sessionId: "other" } },
      command("confirm", approval),
    ), /approval_session_mismatch/u)
    await assert.rejects(env.client.confirm(request.id, { ...approval, inputDigest: "changed" }), /approval_not_pending/u)

    await env.client.confirm(request.id, approval)
    await env.client.confirm(request.id, approval)
    await env.core.whenIdle()
    assert.equal(effects, 1)
    const afterRepeatedConfirmation = effects
    env.core.close()
    env.open()
    await env.client.confirm(request.id, approval)
    await env.core.whenIdle()
    assert.equal(effects, 1)
    assert.equal((await env.client.view(request.id)).phase, "completed")
    return { beforeApproval, afterRepeatedConfirmation, afterReopenAndRetry: effects,
      rejection: { wrongSession: "approval_session_mismatch", changedDigest: "approval_not_pending" } }
  } finally {
    env.core.close()
  }
}

try {
  const aria = await fileDelivery("aria")
  const customer = await fileDelivery("customer")
  assert.equal(aria.receipt.file.sha256, customer.receipt.file.sha256)
  const approval = await exactApproval()
  const evidence = {
    format: "portfolio-aria.v1",
    sourceRevision,
    capturedAt: new Date().toISOString(),
    runtime: process.version,
    scope: "provider deterministico, attore e dati sintetici, journal SQLite locale, archivio di test",
    tests,
    input: { path: "incassi.csv", sha256: digest(csv) },
    output: { path: "incassi.docx", ...aria.receipt.file },
    delivery: [aria.receipt, customer.receipt],
    approval,
  }
  await writeFile(new URL("./incassi.csv", import.meta.url), csv)
  await writeFile(new URL("./incassi.docx", import.meta.url), aria.bytes)
  await writeFile(new URL("../prove/aria.json", import.meta.url), JSON.stringify(evidence, null, 2) + "\n")
  console.log("Aria: " + tests.passed + " test, 2 host e 1 scrittura dopo conferme ripetute.")
} finally {
  for (const drain of cleanups.reverse()) drain()
}
