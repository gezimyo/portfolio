import assert from "node:assert/strict"
import { createHash } from "node:crypto"
import { readFile } from "node:fs/promises"
import test from "node:test"

const read = relative => readFile(new URL(relative, import.meta.url))
const parse = async relative => JSON.parse(await read(relative))
const sha256 = bytes => createHash("sha256").update(bytes).digest("hex")

function readableSuite(receipt, format) {
  assert.equal(receipt.format, format)
  assert.match(receipt.sourceRevision, /^[a-f0-9]{40}$/u)
  assert.ok(!Number.isNaN(Date.parse(receipt.capturedAt)))
  assert.match(receipt.runtime, /^v24\./u)
  assert.ok(Number.isInteger(receipt.tests.total) && receipt.tests.total > 0)
  assert.equal(receipt.tests.total, receipt.tests.passed)
  assert.equal(receipt.tests.failed, 0)
  assert.equal(receipt.tests.skipped, 0)
}

function verifyDocument(bytes, expected) {
  assert.equal(bytes.length, expected.bytes)
  assert.equal(sha256(bytes), expected.sha256)
}

test("Aria: il CSV e il Word scaricabili coincidono con la ricevuta", async () => {
  const evidence = await parse("./aria.json")
  readableSuite(evidence, "portfolio-aria.v1")
  const [csv, docx] = await Promise.all([read("../examples/incassi.csv"), read("../examples/incassi.docx")])
  assert.equal(sha256(csv), evidence.input.sha256)
  verifyDocument(docx, evidence.output)
  const altered = Buffer.from(docx)
  altered[0] ^= 1
  assert.throws(() => verifyDocument(altered, evidence.output), assert.AssertionError)
})

test("Aria: due host, riapertura con zero nuovi effetti e una sola scrittura confermata", async () => {
  const evidence = await parse("./aria.json")
  const { delivery, output, approval } = evidence
  assert.deepEqual(delivery.map(record => record.host), ["aria", "customer"])
  for (const record of delivery) {
    assert.equal(record.result, "completed")
    assert.equal(record.completedDelegations, 1)
    assert.equal(record.file.sha256, output.sha256)
    assert.equal(record.afterReopen.sha256, output.sha256)
    assert.deepEqual(record.afterReopen.additionalCalls, { provider: 0, renderer: 0, storageWrites: 0 })
    assert.deepEqual(record.rejection, { crossTenant: "work_missing", alteredFile: "file_integrity_failed" })
  }
  assert.equal(approval.beforeApproval, 0)
  assert.equal(approval.afterRepeatedConfirmation, 1)
  assert.equal(approval.afterReopenAndRetry, 1)
  assert.deepEqual(approval.rejection, { wrongSession: "approval_session_mismatch", changedDigest: "approval_not_pending" })
})

test("Veloce: firma richiesta, deduplicazione e contabilizzazione dell’acconto nei tre profili", async () => {
  const evidence = await parse("./veloce.json")
  readableSuite(evidence, "portfolio-veloce.v1")
  assert.deepEqual(evidence.rejection, { unsignedStatus: 401, casesAfterWrongSender: 0 })
  assert.deepEqual(evidence.outcomes.map(record => record.profile), ["prodotti", "servizi", "misto"])
  for (const record of evidence.outcomes) {
    assert.equal(record.acceptedDeliveries, 2)
    assert.equal(record.savedRequests, 1)
    assert.equal(record.savedQuotes, 1)
    assert.match(record.quotationPdf.sha256, /^[a-f0-9]{64}$/u)
    assert.ok(Number.isInteger(record.quotationPdf.bytes) && record.quotationPdf.bytes > 0)
    assert.equal(record.checkoutsWithoutConsent, 0)
    assert.equal(record.checkoutsAfterRepeatedConsent, 1)
    assert.equal(record.capturesBeforeSettlement, 0)
    assert.equal(record.capturesAfterSettlement, 1)
    assert.ok(Number.isInteger(record.depositCents) && record.depositCents > 0)
    assert.equal(record.totalCents - record.depositCents, record.remainingCents)
  }
})
