import { afterEach, describe, expect, test } from "bun:test"
import { stalwartClientConfig } from "../src/client/stalwartClientConfig.js"
import { visitorBookingBook } from "../src/visitorScheduling/booking/visitorBookingBook.js"
import { visitorBookingBusy } from "../src/visitorScheduling/booking/visitorBookingBusy.js"
import { visitorBookingCancel } from "../src/visitorScheduling/booking/visitorBookingCancel.js"
import { visitorBookingErase } from "../src/visitorScheduling/booking/visitorBookingErase.js"
import { visitorBookingExport } from "../src/visitorScheduling/booking/visitorBookingExport.js"
import { visitorBookingHold } from "../src/visitorScheduling/booking/visitorBookingHold.js"
import { visitorBookingManage } from "../src/visitorScheduling/booking/visitorBookingManage.js"
import { visitorBookingPage } from "../src/visitorScheduling/booking/visitorBookingPage.js"
import { visitorBookingPrefs } from "../src/visitorScheduling/booking/visitorBookingPrefs.js"
import { visitorBookingReschedule } from "../src/visitorScheduling/booking/visitorBookingReschedule.js"
import { visitorBookingResend } from "../src/visitorScheduling/booking/visitorBookingResend.js"
import { visitorBookingSlots } from "../src/visitorScheduling/booking/visitorBookingSlots.js"
import { visitorBookingVerify } from "../src/visitorScheduling/booking/visitorBookingVerify.js"
import { type FetchMockRequest, fetchMockCreate, fetchMockJson } from "./fetchMock.js"

/** The admin token must never leak into anonymous visitor calls; it is set here to prove that. */
const config = stalwartClientConfig({ baseUrl: "https://mail.example.com", token: "API_admin_must_not_leak" })
if (!config.success) throw new Error("fixture config invalid")

const now = 1_800_000_000

const manageReply = {
  now,
  booking: {
    status: "confirmed",
    start: 1_800_003_600,
    end: 1_800_005_400,
    previousStart: null,
    timeZone: "Europe/Berlin",
    locale: "de",
    pageName: "Intro call",
    pagePath: "alice/intro",
    profile: { displayName: "Alice", avatar: null, contactEmail: null, contactPhone: null, path: "alice" },
    hosts: [{ displayName: "Alice", email: null }],
    resources: [],
    location: null,
    conference: null,
    bookerName: "Bob",
    bookerEmail: "bob@example.com",
    bookerPhone: null,
    guests: [],
    answers: [],
    note: null,
    hostMessage: null,
    suggestedTimes: [],
    cancellation: null,
    emailReminders: true,
    links: [],
    uid: null,
    seats: null,
    purgeAt: null,
  },
  actions: {
    reschedule: true,
    cancel: true,
    lockedReason: null,
    cutoffAt: null,
    cancelReason: "optional",
    cancellationPolicy: null,
    durations: [1800],
    optOut: false,
  },
}

/** Replies keyed by the request path. Each mocked POST records its parsed JSON body. */
const replies: Record<string, unknown> = {
  "/api/booking/page": { now, type: "page" },
  "/api/booking/slots": { now, from: 1, to: 2, slots: [{ start: 1_800_003_600 }], fullDays: [] },
  "/api/booking/hold": { now, hold: "h1", expires: now + 600, start: 1_800_003_600, end: 1_800_005_400, host: null },
  "/api/booking/book": {
    now,
    status: "awaitingVerification",
    manage: null,
    verify: { mode: "code", expires: now },
    booking: null,
  },
  "/api/booking/verify": { now, status: "confirmed", manage: "m1", verify: null, booking: null },
  "/api/booking/resend": { now, status: "awaitingVerification" },
  "/api/booking/manage": manageReply,
  "/api/booking/reschedule": manageReply,
  "/api/booking/cancel": manageReply,
  "/api/booking/prefs": manageReply,
  "/api/booking/export": {
    now,
    booking: manageReply.booking,
    createdAt: now,
    verifiedAt: null,
    consentAt: null,
    history: [],
  },
  "/api/booking/erase": { now, deleted: true },
  "/api/booking/busy": { now, busy: [{ start: 1, end: 2, tentative: false }] },
}

let mock: ReturnType<typeof fetchMockCreate> | undefined
afterEach(() => {
  mock?.restore()
  mock = undefined
})

/** Install a mock that answers the path from `replies`; `status` overrides the HTTP status for one path. */
function apiMockCreate(overrides: Record<string, { status: number; body: unknown }> = {}) {
  mock = fetchMockCreate((request: FetchMockRequest) => {
    const path = new URL(request.url).pathname
    const override = overrides[path]
    if (override !== undefined) return fetchMockJson(override.body, override.status)
    const reply = replies[path]
    if (reply === undefined) return fetchMockJson({ error: "notAvailable", now }, 404)
    return fetchMockJson(reply)
  })
  return mock
}

function lastRequest(m: ReturnType<typeof fetchMockCreate>): {
  path: string
  method: string
  body: unknown
  headers: Record<string, string>
} {
  const request = m.requests.at(-1)
  if (request === undefined) throw new Error("no request was sent")
  const body = typeof request.body === "string" ? JSON.parse(request.body) : request.body
  return { path: new URL(request.url).pathname, method: request.method, body, headers: request.headers }
}

function headerValue(headers: Record<string, string>, name: string): string | undefined {
  const key = Object.keys(headers).find((k) => k.toLowerCase() === name.toLowerCase())
  return key === undefined ? undefined : headers[key]
}

describe("visitor booking: anonymous POST /api/booking/* routes", () => {
  test("visitorBookingPage posts path and link without admin credentials", async () => {
    const m = apiMockCreate()
    const r = await visitorBookingPage({ config: config.data, path: "alice/intro", link: "L1", lang: "de" })
    expect(r.success).toBe(true)
    const sent = lastRequest(m)
    expect(sent.method).toBe("POST")
    expect(sent.path).toBe("/api/booking/page")
    expect(sent.body).toEqual({ path: "alice/intro", link: "L1", lang: "de" })
    expect(headerValue(sent.headers, "Authorization")).toBeUndefined()
  })

  test("visitorBookingPage with a signed-in bearer sends only that bearer, never the admin token", async () => {
    const m = apiMockCreate()
    await visitorBookingPage({ config: config.data, path: "alice", bearer: "visitor-token" })
    const sent = lastRequest(m)
    expect(headerValue(sent.headers, "Authorization")).toBe("Bearer visitor-token")
    expect(sent.body).toEqual({ path: "alice" })
  })

  test("visitorBookingSlots sends the window in seconds and omits unset optionals", async () => {
    const m = apiMockCreate()
    const r = await visitorBookingSlots({ config: config.data, path: "alice/intro", from: 1, to: 2, duration: 1800 })
    expect(r.success).toBe(true)
    expect(lastRequest(m).path).toBe("/api/booking/slots")
    expect(lastRequest(m).body).toEqual({ path: "alice/intro", from: 1, to: 2, duration: 1800 })
  })

  test("visitorBookingSlots can address a manage token and a resource index", async () => {
    const m = apiMockCreate()
    await visitorBookingSlots({ config: config.data, manage: "m1", from: 1, to: 2, duration: 1800, resource: 0 })
    expect(lastRequest(m).body).toEqual({ manage: "m1", from: 1, to: 2, duration: 1800, resource: 0 })
  })

  test("visitorBookingHold sends the PoW solution and returns the hold token", async () => {
    const m = apiMockCreate()
    const r = await visitorBookingHold({
      config: config.data,
      path: "alice/intro",
      start: 1_800_003_600,
      duration: 1800,
      pow: { challenge: "c1", nonce: 42 },
    })
    expect(r.success).toBe(true)
    if (r.success) expect(r.data.hold).toBe("h1")
    expect(lastRequest(m).body).toEqual({
      path: "alice/intro",
      start: 1_800_003_600,
      duration: 1800,
      pow: { challenge: "c1", nonce: 42 },
    })
  })

  test("visitorBookingBook maps answers, location and consent in camelCase", async () => {
    const m = apiMockCreate()
    const r = await visitorBookingBook({
      config: config.data,
      hold: "h1",
      name: "Bob",
      email: "bob@example.com",
      guests: ["carol@example.com"],
      answers: [{ key: "topic", values: ["pricing"] }],
      location: { key: "phone", value: "+49 30 1" },
      timeZone: "Europe/Berlin",
      locale: "de",
      consent: true,
      emailReminders: false,
      pow: { challenge: "c2", nonce: 7 },
    })
    expect(r.success).toBe(true)
    expect(lastRequest(m).path).toBe("/api/booking/book")
    expect(lastRequest(m).body).toEqual({
      hold: "h1",
      name: "Bob",
      email: "bob@example.com",
      guests: ["carol@example.com"],
      answers: [{ key: "topic", values: ["pricing"] }],
      location: { key: "phone", value: "+49 30 1" },
      timeZone: "Europe/Berlin",
      locale: "de",
      consent: true,
      emailReminders: false,
      pow: { challenge: "c2", nonce: 7 },
    })
  })

  test("visitorBookingVerify sends the code and peek flag", async () => {
    const m = apiMockCreate()
    const r = await visitorBookingVerify({ config: config.data, token: "v1", code: "123456", peek: false })
    expect(r.success).toBe(true)
    expect(lastRequest(m).path).toBe("/api/booking/verify")
    expect(lastRequest(m).body).toEqual({ token: "v1", code: "123456", peek: false })
  })

  test("visitorBookingResend sends check and PoW", async () => {
    const m = apiMockCreate()
    const r = await visitorBookingResend({
      config: config.data,
      token: "v1",
      check: true,
      pow: { challenge: "c3", nonce: 0 },
    })
    expect(r.success).toBe(true)
    expect(lastRequest(m).path).toBe("/api/booking/resend")
    expect(lastRequest(m).body).toEqual({ token: "v1", check: true, pow: { challenge: "c3", nonce: 0 } })
  })

  test("visitorBookingManage, export and erase send the manage token and lang only", async () => {
    const m = apiMockCreate()
    await visitorBookingManage({ config: config.data, token: "m1", lang: "de" })
    expect(lastRequest(m).path).toBe("/api/booking/manage")
    expect(lastRequest(m).body).toEqual({ token: "m1", lang: "de" })

    await visitorBookingExport({ config: config.data, token: "m1" })
    expect(lastRequest(m).path).toBe("/api/booking/export")
    expect(lastRequest(m).body).toEqual({ token: "m1" })

    const erased = await visitorBookingErase({ config: config.data, token: "m1" })
    expect(erased.success).toBe(true)
    if (erased.success) expect(erased.data.deleted).toBe(true)
    expect(lastRequest(m).path).toBe("/api/booking/erase")
  })

  test("visitorBookingReschedule sends the new hold and reason", async () => {
    const m = apiMockCreate()
    await visitorBookingReschedule({ config: config.data, token: "m1", hold: "h2", reason: "moved" })
    expect(lastRequest(m).path).toBe("/api/booking/reschedule")
    expect(lastRequest(m).body).toEqual({ token: "m1", hold: "h2", reason: "moved" })
  })

  test("visitorBookingCancel sends a registry cancel reason and message", async () => {
    const m = apiMockCreate()
    await visitorBookingCancel({ config: config.data, token: "m1", reason: "scheduleConflict", message: "Sorry" })
    expect(lastRequest(m).path).toBe("/api/booking/cancel")
    expect(lastRequest(m).body).toEqual({ token: "m1", reason: "scheduleConflict", message: "Sorry" })
  })

  test("visitorBookingPrefs sends only the preferences that are set", async () => {
    const m = apiMockCreate()
    await visitorBookingPrefs({ config: config.data, token: "m1", emailReminders: false })
    expect(lastRequest(m).path).toBe("/api/booking/prefs")
    expect(lastRequest(m).body).toEqual({ token: "m1", emailReminders: false })
  })

  test("visitorBookingBusy sends the signed-in bearer and the window", async () => {
    const m = apiMockCreate()
    const r = await visitorBookingBusy({ config: config.data, from: 1, to: 2, bearer: "visitor-token" })
    expect(r.success).toBe(true)
    if (r.success) expect(r.data.busy).toEqual([{ start: 1, end: 2, tentative: false }])
    expect(lastRequest(m).path).toBe("/api/booking/busy")
    expect(headerValue(lastRequest(m).headers, "Authorization")).toBe("Bearer visitor-token")
    expect(lastRequest(m).body).toEqual({ from: 1, to: 2 })
  })
})

describe("visitor booking: validation and errors", () => {
  test("invalid options fail before any request is sent", async () => {
    const m = apiMockCreate()
    const r = await visitorBookingSlots({ config: config.data, from: 1, to: 2, duration: 0 })
    expect(r.success).toBe(false)
    expect(m.requests).toHaveLength(0)
  })

  test("busy without a bearer fails before any request is sent", async () => {
    const m = apiMockCreate()
    const r = await visitorBookingBusy({ config: config.data, from: 1, to: 2, bearer: "" })
    expect(r.success).toBe(false)
    expect(m.requests).toHaveLength(0)
  })

  test("an unknown cancel reason is rejected locally", async () => {
    const m = apiMockCreate()
    const r = await visitorBookingCancel({ config: config.data, token: "m1", reason: "bored" as never })
    expect(r.success).toBe(false)
    expect(m.requests).toHaveLength(0)
  })

  test("a taken slot surfaces as a failed result with the server error body", async () => {
    apiMockCreate({ "/api/booking/hold": { status: 409, body: { error: "taken", now, reason: "booked" } } })
    const r = await visitorBookingHold({ config: config.data, path: "alice/intro", start: 1, duration: 1800 })
    expect(r.success).toBe(false)
  })

  test("a reply without `now` is rejected as an unexpected shape", async () => {
    apiMockCreate({ "/api/booking/page": { status: 200, body: { type: "page" } } })
    const r = await visitorBookingPage({ config: config.data, path: "alice" })
    expect(r.success).toBe(false)
  })
})
