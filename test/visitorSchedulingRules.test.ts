import { afterEach, describe, expect, test } from "bun:test"
import { cliConfigLoad } from "../src/cli/cliConfigLoad.js"
import { stalwartClientConfig } from "../src/client/stalwartClientConfig.js"
import { visitorBookingBook } from "../src/visitorScheduling/booking/visitorBookingBook.js"
import { visitorBookingHold } from "../src/visitorScheduling/booking/visitorBookingHold.js"
import { visitorBookingPrefs } from "../src/visitorScheduling/booking/visitorBookingPrefs.js"
import { visitorBookingReschedule } from "../src/visitorScheduling/booking/visitorBookingReschedule.js"
import { visitorBookingResend } from "../src/visitorScheduling/booking/visitorBookingResend.js"
import { visitorCliConfigFlags } from "../src/visitorScheduling/cli/visitorSchedulingFlags.js"
import { visitorPollOrganizer } from "../src/visitorScheduling/poll/visitorPollOrganizer.js"
import { visitorPowChallenge } from "../src/visitorScheduling/pow/visitorPowChallenge.js"
import { type FetchMockRequest, fetchMockCreate, fetchMockJson } from "./fetchMock.js"

const config = stalwartClientConfig({ baseUrl: "https://mail.example.com", token: "API_admin_must_not_leak" })
if (!config.success) throw new Error("fixture config invalid")

const now = 1_800_000_000

let mock: ReturnType<typeof fetchMockCreate> | undefined
afterEach(() => {
  mock?.restore()
  mock = undefined
})

/** Answers each path with `{ now, ...extra }` so every route parses as a successful reply. */
function okMock(extra: Record<string, unknown> = {}) {
  mock = fetchMockCreate(() => fetchMockJson({ now, ...extra }))
  return mock
}

function bodyOf(request: FetchMockRequest | undefined): Record<string, unknown> {
  if (request === undefined) throw new Error("no request was sent")
  return JSON.parse(String(request.body)) as Record<string, unknown>
}

function lastPath(): string {
  const request = mock?.requests.at(-1)
  if (request === undefined) throw new Error("no request was sent")
  return new URL(request.url).pathname
}

describe("reschedule: pow is the book challenge, and the hold comes from the manage token", () => {
  test("a book challenge from visitorPowChallenge is the pow sent with visitorBookingReschedule", async () => {
    okMock({ challenge: "book-challenge", difficulty: 12, expires: now + 300 })
    const challenge = await visitorPowChallenge({ config: config.data, path: "alice/intro", action: "book" })
    expect(challenge.success).toBe(true)
    if (!challenge.success) return
    expect(bodyOf(mock?.requests[0])).toEqual({ path: "alice/intro", action: "book" })

    const solved = { challenge: challenge.data.challenge, nonce: 7 }
    const r = await visitorBookingReschedule({ config: config.data, token: "m1", hold: "h-reschedule", pow: solved })
    expect(r.success).toBe(true)
    expect(lastPath()).toBe("/api/booking/reschedule")
    expect(bodyOf(mock?.requests.at(-1))).toEqual({
      token: "m1",
      hold: "h-reschedule",
      pow: { challenge: "book-challenge", nonce: 7 },
    })
  })

  test("a reschedule hold is requested with the manage token and no path or link", async () => {
    okMock({ hold: "h-reschedule", expires: now + 600, start: 1_800_003_600, end: 1_800_005_400, host: null })
    const r = await visitorBookingHold({ config: config.data, manage: "m1", start: 1_800_003_600, duration: 1800 })
    expect(r.success).toBe(true)
    expect(lastPath()).toBe("/api/booking/hold")
    expect(bodyOf(mock?.requests.at(-1))).toEqual({ manage: "m1", start: 1_800_003_600, duration: 1800 })
  })

  test("a booking hold is requested with path and never sends manage", async () => {
    okMock({ hold: "h-book", expires: now + 600, start: 1_800_003_600, end: 1_800_005_400, host: null })
    await visitorBookingHold({ config: config.data, path: "alice/intro", start: 1_800_003_600, duration: 1800 })
    expect(bodyOf(mock?.requests.at(-1))).toEqual({ path: "alice/intro", start: 1_800_003_600, duration: 1800 })
    expect(bodyOf(mock?.requests.at(-1))).not.toHaveProperty("manage")
  })

  test("visitorBookingBook drops a manage field, so a reschedule hold is never sent to book", async () => {
    okMock({ status: "awaitingVerification", manage: null, verify: null, booking: null })
    const extra = { config: config.data, hold: "h-book", manage: "m1" }
    await visitorBookingBook(extra as never)
    expect(lastPath()).toBe("/api/booking/book")
    expect(bodyOf(mock?.requests.at(-1))).toEqual({ hold: "h-book" })
  })
})

describe("resend: the verify token only, check needs no pow", () => {
  test("check sends the verify token and check, with no pow", async () => {
    okMock({ status: "awaitingVerification" })
    const r = await visitorBookingResend({ config: config.data, token: "v1", check: true })
    expect(r.success).toBe(true)
    expect(lastPath()).toBe("/api/booking/resend")
    expect(bodyOf(mock?.requests.at(-1))).toEqual({ token: "v1", check: true })
  })
})

describe("opt-out: optOut is sent as given and needs only the manage token", () => {
  test("optOut true goes out with the manage token and no bearer", async () => {
    okMock()
    await visitorBookingPrefs({ config: config.data, token: "m1", optOut: true })
    expect(bodyOf(mock?.requests.at(-1))).toEqual({ token: "m1", optOut: true })
    const headers = mock?.requests.at(-1)?.headers ?? {}
    expect(Object.keys(headers).some((key) => key.toLowerCase() === "authorization")).toBe(false)
  })

  test("optOut false is sent as false; the server then changes nothing", async () => {
    okMock()
    await visitorBookingPrefs({ config: config.data, token: "m1", optOut: false })
    expect(bodyOf(mock?.requests.at(-1))).toEqual({ token: "m1", optOut: false })
  })
})

describe("organizer: the bearer is mandatory and checked before any request", () => {
  test("an empty bearer fails locally and sends nothing", async () => {
    okMock()
    const r = await visitorPollOrganizer({ config: config.data, path: "alice/team-sync", action: "close", bearer: "" })
    expect(r.success).toBe(false)
    expect(mock?.requests).toHaveLength(0)
  })

  test("a missing bearer fails locally and sends nothing", async () => {
    okMock()
    const r = await visitorPollOrganizer({
      config: config.data,
      path: "alice/team-sync",
      action: "close",
    } as never)
    expect(r.success).toBe(false)
    expect(mock?.requests).toHaveLength(0)
  })

  test("the organizer bearer is the only credential sent", async () => {
    okMock()
    const r = await visitorPollOrganizer({
      config: config.data,
      path: "alice/team-sync",
      action: "close",
      bearer: "organizer-token",
    })
    expect(r.success).toBe(true)
    const headers = mock?.requests.at(-1)?.headers ?? {}
    expect(headers.Authorization).toBe("Bearer organizer-token")
  })
})

describe("CLI --token: a link token is never read as the admin credential", () => {
  const ADMIN = "API_admin_from_env"

  async function withAdminEnv<T>(fn: () => T): Promise<T> {
    const previous = process.env.STALWART_TOKEN
    process.env.STALWART_TOKEN = ADMIN
    try {
      return fn()
    } finally {
      if (previous === undefined) delete process.env.STALWART_TOKEN
      else process.env.STALWART_TOKEN = previous
    }
  }

  test("visitorCliConfigFlags keeps only baseUrl", () => {
    const flags = { baseUrl: "https://mail.example.com", token: "EDIT_LINK", bearer: "b", link: "L" }
    expect(visitorCliConfigFlags(flags)).toEqual({ baseUrl: "https://mail.example.com" })
    expect(visitorCliConfigFlags({})).toEqual({})
  })

  test("config loaded from visitor flags keeps the admin env token, not the link token", async () => {
    await withAdminEnv(() => {
      const flags = { baseUrl: "https://mail.example.com", token: "EDIT_LINK" }
      const loaded = cliConfigLoad(visitorCliConfigFlags(flags))
      expect(loaded.success).toBe(true)
      expect(loaded.success ? loaded.data.token : undefined).toBe(ADMIN)
    })
  })

  test("the unfiltered flags would have replaced the admin token with the link token", async () => {
    await withAdminEnv(() => {
      const flags = { baseUrl: "https://mail.example.com", token: "EDIT_LINK" }
      const loaded = cliConfigLoad(flags)
      expect(loaded.success ? loaded.data.token : undefined).toBe("EDIT_LINK")
    })
  })
})
