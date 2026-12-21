import { afterEach, describe, expect, test } from "bun:test"
import { stalwartClientConfig } from "../src/client/stalwartClientConfig.js"
import { visitorBookingHold } from "../src/visitorScheduling/booking/visitorBookingHold.js"
import { visitorBookingPrefs } from "../src/visitorScheduling/booking/visitorBookingPrefs.js"
import { visitorBookingResend } from "../src/visitorScheduling/booking/visitorBookingResend.js"
import { visitorBookingVerify } from "../src/visitorScheduling/booking/visitorBookingVerify.js"
import { visitorPollOrganizer } from "../src/visitorScheduling/poll/visitorPollOrganizer.js"
import { visitorPollVerify } from "../src/visitorScheduling/poll/visitorPollVerify.js"
import { fetchMockCreate } from "./fetchMock.js"

const config = stalwartClientConfig({ baseUrl: "https://mail.example.com" })
if (!config.success) throw new Error("fixture config invalid")

const now = 1_800_000_000

let mock: ReturnType<typeof fetchMockCreate> | undefined
afterEach(() => {
  mock?.restore()
  mock = undefined
})

/** Every request gets the same HTTP status line and body. Objects are sent as JSON, strings as raw text. */
function replyWith(status: number, statusText: string, body: unknown) {
  mock = fetchMockCreate(
    () =>
      new Response(typeof body === "string" ? body : JSON.stringify(body), {
        status,
        statusText,
        headers: { "Content-Type": "application/json" },
      }),
  )
  return mock
}

describe("visitor errors: wrongCode and attemptsLeft", () => {
  test("a wrong code keeps the status, the raw errorData and attemptsLeft on visitorError", async () => {
    replyWith(400, "Bad Request", { error: "wrongCode", now, attemptsLeft: 2 })
    const r = await visitorPollVerify({ config: config.data, token: "v1", code: "000000" })
    expect(r.success).toBe(false)
    if (r.success) return
    expect(r.statusCode).toBe(400)
    expect(r.errorMessage).toBe("Bad Request")
    expect(JSON.parse(r.errorData ?? "null")).toEqual({ error: "wrongCode", now, attemptsLeft: 2 })
    expect(r.visitorError).toEqual({ error: "wrongCode", now, attemptsLeft: 2 })
    expect(r.visitorError?.attemptsLeft).toBe(2)
  })

  test("the booking verify path exposes the same attemptsLeft", async () => {
    replyWith(400, "Bad Request", { error: "wrongCode", now, attemptsLeft: 0 })
    const r = await visitorBookingVerify({ config: config.data, token: "v1", code: "000000" })
    expect(r.success).toBe(false)
    if (r.success) return
    expect(r.visitorError?.error).toBe("wrongCode")
    expect(r.visitorError?.attemptsLeft).toBe(0)
  })
})

describe("visitor errors: captcha, rate limit, closed, taken, invalid, sign-in, forbidden", () => {
  test("captchaRequired carries the challenge to solve and the 403 status", async () => {
    const challenge = { challenge: "c9", difficulty: 18, expires: now + 300 }
    replyWith(403, "Forbidden", { error: "captchaRequired", now, challenge })
    const r = await visitorBookingHold({
      config: config.data,
      path: "alice/intro",
      start: 1_800_003_600,
      duration: 1800,
    })
    expect(r.success).toBe(false)
    if (r.success) return
    expect(r.statusCode).toBe(403)
    expect(r.visitorError?.error).toBe("captchaRequired")
    expect(r.visitorError?.challenge).toEqual(challenge)
    expect(r.visitorError?.attemptsLeft).toBeUndefined()
  })

  test("rateLimited carries retryAfter in seconds and the 429 status", async () => {
    replyWith(429, "Too Many Requests", { error: "rateLimited", now, retryAfter: 60 })
    const r = await visitorBookingResend({ config: config.data, token: "v1" })
    expect(r.success).toBe(false)
    if (r.success) return
    expect(r.statusCode).toBe(429)
    expect(r.visitorError?.retryAfter).toBe(60)
    expect(r.visitorError?.challenge).toBeUndefined()
  })

  test("closed carries its reason, and status is absent when the server omits it", async () => {
    replyWith(409, "Conflict", { error: "closed", now, reason: "cutoff" })
    const r = await visitorBookingHold({
      config: config.data,
      path: "alice/intro",
      start: 1_800_003_600,
      duration: 1800,
    })
    expect(r.success).toBe(false)
    if (r.success) return
    expect(r.statusCode).toBe(409)
    expect(r.visitorError).toEqual({ error: "closed", now, reason: "cutoff" })
    expect(r.visitorError?.status).toBeUndefined()
  })

  test("closed carries both reason and status when the server sends both", async () => {
    replyWith(409, "Conflict", { error: "closed", now, reason: "deadline", status: "cancelled" })
    const r = await visitorPollVerify({ config: config.data, token: "v1", code: "123456" })
    expect(r.success).toBe(false)
    if (r.success) return
    expect(r.visitorError?.reason).toBe("deadline")
    expect(r.visitorError?.status).toBe("cancelled")
  })

  test("taken carries the reason booked or held", async () => {
    replyWith(409, "Conflict", { error: "taken", now, reason: "booked" })
    const r = await visitorBookingHold({
      config: config.data,
      path: "alice/intro",
      start: 1_800_003_600,
      duration: 1800,
    })
    expect(r.success).toBe(false)
    if (r.success) return
    expect(r.visitorError?.error).toBe("taken")
    expect(r.visitorError?.reason).toBe("booked")
  })

  test("invalid carries the per-field reasons", async () => {
    replyWith(400, "Bad Request", { error: "invalid", now, fields: [{ field: "start", reason: "notAllowed" }] })
    const r = await visitorBookingHold({ config: config.data, path: "alice/intro", start: 1, duration: 1800 })
    expect(r.success).toBe(false)
    if (r.success) return
    expect(r.visitorError?.fields).toEqual([{ field: "start", reason: "notAllowed" }])
  })

  test("signInRequired carries the audience and the 401 status", async () => {
    replyWith(401, "Unauthorized", { error: "signInRequired", now, audience: "signedIn" })
    const r = await visitorPollOrganizer({
      config: config.data,
      path: "alice/team-sync",
      action: "close",
      bearer: "stale",
    })
    expect(r.success).toBe(false)
    if (r.success) return
    expect(r.statusCode).toBe(401)
    expect(r.visitorError?.audience).toBe("signedIn")
  })

  test("forbidden (for example optOut on an unverified booking) is typed as forbidden with 403", async () => {
    replyWith(403, "Forbidden", { error: "forbidden", now })
    const r = await visitorBookingPrefs({ config: config.data, token: "m1", optOut: true })
    expect(r.success).toBe(false)
    if (r.success) return
    expect(r.statusCode).toBe(403)
    expect(r.visitorError).toEqual({ error: "forbidden", now })
  })
})

describe("visitor errors: bodies that are not visitor error bodies", () => {
  test("a non-JSON gateway body keeps the raw text and has no visitorError", async () => {
    replyWith(502, "Bad Gateway", "<html>upstream down</html>")
    const r = await visitorBookingResend({ config: config.data, token: "v1" })
    expect(r.success).toBe(false)
    if (r.success) return
    expect(r.statusCode).toBe(502)
    expect(r.errorData).toBe("<html>upstream down</html>")
    expect(r.visitorError).toBeUndefined()
  })

  test("a JSON error body without the visitor `error` field keeps no visitorError", async () => {
    replyWith(500, "Internal Server Error", { message: "boom" })
    const r = await visitorBookingResend({ config: config.data, token: "v1" })
    expect(r.success).toBe(false)
    if (r.success) return
    expect(r.statusCode).toBe(500)
    expect(JSON.parse(r.errorData ?? "null")).toEqual({ message: "boom" })
    expect(r.visitorError).toBeUndefined()
  })

  test("a visitor error body without `now` is not treated as typed", async () => {
    replyWith(400, "Bad Request", { error: "wrongCode", attemptsLeft: 1 })
    const r = await visitorPollVerify({ config: config.data, token: "v1", code: "000000" })
    expect(r.success).toBe(false)
    if (r.success) return
    expect(r.statusCode).toBe(400)
    expect(r.visitorError).toBeUndefined()
  })
})
