import assert from "node:assert/strict"
import { execFileSync } from "node:child_process"
import { createHash, createHmac } from "node:crypto"
import { once } from "node:events"
import { writeFile } from "node:fs/promises"
import { resolve } from "node:path"
import { pathToFileURL } from "node:url"

const [sourceDirectory, sourceRevision] = process.argv.slice(2)
assert.ok(sourceDirectory, "Serve il percorso del checkout Veloce autorizzato")
assert.match(sourceRevision ?? "", /^[a-f0-9]{40}$/u)
const source = resolve(sourceDirectory)
const load = file => import(pathToFileURL(resolve(source, file)).href)
const [{ openStore }, { seedShowroom }, { createBusinessWhatsAppSandbox }, { createCarwashWebhooks }] =
  await Promise.all([
    load("src/store.mjs"), load("src/showroom-catalog.mjs"),
    load("src/business-whatsapp-sandbox.mjs"), load("src/carwash-webhooks.mjs"),
  ])

const testFiles = [
  "test/business-whatsapp-sandbox.test.mjs",
  "test/business-whatsapp-purchase.test.mjs",
  "test/restaurant-whatsapp-sandbox.test.mjs",
  "test/business-profiles.test.mjs",
]
const suite = execFileSync(process.execPath, ["--test", "--test-reporter=tap", ...testFiles],
  { cwd: source, encoding: "utf8" })
const stat = name => Number(suite.match(new RegExp("^# " + name + " (\\d+)$", "m"))?.[1])
const tests = { total: stat("tests"), passed: stat("pass"), failed: stat("fail"), skipped: stat("skipped") }
assert.ok(tests.total > 0)
assert.equal(tests.passed, tests.total)
assert.equal(tests.failed + tests.skipped, 0)

const scenarios = [
  { name: "prodotti", workspace: "caseificio", request: "2 mozzarelle fiordilatte per ritiro", expected: 920, deposit: 200 },
  { name: "servizi", workspace: "studio", request: "una consulenza di progetto", expected: 14640, deposit: 2000 },
  { name: "misto", workspace: "scarpe", request: "una Sneaker Alba e un adattamento plantare", expected: 6800, deposit: 2000 },
]
const quotes = []
let clock = Date.now()
let paymentSettled = false
let checkoutCount = 0
let messageCount = 0
const adapters = {
  meta: {
    async sendText() { return "wamid.portfolio-text-" + ++messageCount },
    async sendPdf(file) {
      const bytes = Buffer.from(file)
      assert.equal(bytes.subarray(0, 5).toString(), "%PDF-")
      quotes.push({ bytes: bytes.byteLength, sha256: createHash("sha256").update(bytes).digest("hex") })
      return "wamid.portfolio-pdf-" + quotes.length
    },
  },
  stripe: {
    fingerprint: "portfolio-fixture",
    async open(attempt) {
      assert.equal(attempt.part, "first")
      return { id: "cs_test_portfolio_" + ++checkoutCount, state: "open", url: "https://checkout.stripe.com/fixture" }
    },
    async status(attempt) {
      return { id: attempt.sessionId, state: paymentSettled ? "paid" : "open", intent: "pi_portfolio_fixture" }
    },
  },
}
const config = { verifyToken: "v".repeat(48), metaAppSecret: "b".repeat(32),
  whatsapp: { accountId: "123456789012345", senderId: "654321098765432", recipient: "390123456789" } }
const store = openStore(":memory:")
let relay
try {
  seedShowroom(store)
  const workflow = createBusinessWhatsAppSandbox(store, {
    ...adapters, returnUrl: "https://relay.example/esito-acconto", now: () => clock,
  })
  relay = createCarwashWebhooks(workflow, config, {
    extended: true, checkoutResult: { path: "/esito-acconto", text: "Collaudo" },
  })
  relay.listen(0, "127.0.0.1")
  await once(relay, "listening")
  const url = "http://127.0.0.1:" + relay.address().port
  const { accountId, senderId, recipient } = config.whatsapp

  async function send(id, text, { from = recipient, signed = true } = {}) {
    const body = JSON.stringify({
      object: "whatsapp_business_account",
      entry: [{ id: accountId, changes: [{ field: "messages", value: {
        metadata: { phone_number_id: senderId },
        messages: [{ from, id: "wamid.portfolio-" + id, type: "text", text: { body: text } }],
      } }] }],
    })
    return (await fetch(url + "/webhooks/whatsapp", {
      method: "POST", body, headers: {
        "Content-Type": "application/json",
        ...(signed && { "X-Hub-Signature-256": "sha256=" + createHmac("sha256", config.metaAppSecret).update(body).digest("hex") }),
      },
    })).status
  }

  const unsignedStatus = await send("unsigned", "PROVA PRODOTTI", { signed: false })
  assert.equal(unsignedStatus, 401)
  await send("unexpected-sender", "PROVA PRODOTTI", { from: "390000000000" })
  const casesAfterWrongSender = store.get("SELECT count(*) AS n FROM business_sandbox_case").n
  assert.equal(casesAfterWrongSender, 0)

  const outcomes = []
  for (const [index, scenario] of scenarios.entries()) {
    clock += 1000
    const initial = store.read(scenario.workspace).data
    const previousLeads = new Set(initial.leads.map(({ id }) => id))
    const previousQuotes = new Set(initial.quotes.map(({ id }) => id))
    const query = "PROVA " + scenario.name.toUpperCase() + " " + scenario.request
    for (let attempt = 0; attempt < 2; attempt++) {
      assert.equal(await send(scenario.name + "-lead", query), 200)
    }
    await workflow.pump()
    if (scenario.name === "misto") {
      await send("misto-channel", "Non inserire email. Mandamelo solo qui.")
      await workflow.pump()
      await send("misto-size", "La 39.")
      await workflow.pump()
    }
    const current = store.read(scenario.workspace).data
    const leads = current.leads.filter(({ id }) => !previousLeads.has(id))
    const savedQuotes = current.quotes.filter(({ id }) => !previousQuotes.has(id))
    assert.equal(leads.length, 1)
    assert.equal(savedQuotes.length, 1)
    const [quote] = savedQuotes
    assert.equal(quote.leadId, leads[0].id)
    assert.equal(quote.totals.gross, scenario.expected)
    assert.equal(checkoutCount, index)
    const checkoutBeforeConsent = checkoutCount
    await send(scenario.name + "-other-quote", "ACCETTO " + scenario.name.toUpperCase() + " P-999")
    await workflow.pump()
    assert.equal(checkoutCount, checkoutBeforeConsent)

    for (let attempt = 0; attempt < 2; attempt++) {
      assert.equal(await send(scenario.name + "-consent", "Sì, voglio versare l’acconto."), 200)
    }
    await workflow.pump()
    await workflow.pump()
    assert.equal(checkoutCount - checkoutBeforeConsent, 1)
    const payments = store.read(scenario.workspace).data.paymentRequests
    assert.equal(payments.length, 1)
    assert.equal(payments[0].quoteId, quote.id)
    assert.equal(payments[0].captures.length, 0)
    outcomes.push({
      profile: scenario.name, acceptedDeliveries: 2, savedRequests: leads.length,
      savedQuotes: savedQuotes.length, quotationPdf: quotes.at(index), totalCents: quote.totals.gross,
      checkoutsWithoutConsent: 0, checkoutsAfterRepeatedConsent: checkoutCount - checkoutBeforeConsent,
      capturesBeforeSettlement: payments[0].captures.length,
    })
  }

  paymentSettled = true
  clock += 4000
  for (let pass = 0; pass < 4; pass++) await workflow.pump()
  for (const [index, scenario] of scenarios.entries()) {
    const [payment] = store.read(scenario.workspace).data.paymentRequests
    assert.equal(payment.captures.length, 1)
    const captured = payment.captures[0].amount
    assert.equal(captured, scenario.deposit)
    Object.assign(outcomes[index], {
      capturesAfterSettlement: payment.captures.length,
      depositCents: captured,
      remainingCents: payment.total - captured,
    })
  }
  assert.equal(quotes.length, 3)
  assert.equal(checkoutCount, 3)
  const evidence = {
    format: "portfolio-veloce.v1",
    sourceRevision,
    capturedAt: new Date().toISOString(),
    runtime: process.version,
    scope: "webhook HTTP su loopback, SQLite effimero, trasporti Meta e Stripe simulati",
    tests,
    rejection: { unsignedStatus, casesAfterWrongSender },
    outcomes,
  }
  await writeFile(new URL("../prove/veloce.json", import.meta.url), JSON.stringify(evidence, null, 2) + "\n")
  console.log("Veloce: " + tests.passed + " test, 3 profili, 3 preventivi, 3 acconti simulati.")
} finally {
  if (relay?.listening) await new Promise((resolveClose, reject) => {
    relay.close(error => error ? reject(error) : resolveClose())
  })
  store.close()
}
