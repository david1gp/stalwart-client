import { afterEach, describe, expect, test } from "bun:test"
import { stalwartClientConfig } from "../src/client/stalwartClientConfig.js"
import { visitorPollComment } from "../src/visitorScheduling/poll/visitorPollComment.js"
import { visitorPollGet } from "../src/visitorScheduling/poll/visitorPollGet.js"
import { visitorPollOrganizer } from "../src/visitorScheduling/poll/visitorPollOrganizer.js"
import { visitorPollPrefs } from "../src/visitorScheduling/poll/visitorPollPrefs.js"
import { visitorPollRecover } from "../src/visitorScheduling/poll/visitorPollRecover.js"
import { visitorPollResend } from "../src/visitorScheduling/poll/visitorPollResend.js"
import { visitorPollVerify } from "../src/visitorScheduling/poll/visitorPollVerify.js"
import { visitorPollVote } from "../src/visitorScheduling/poll/visitorPollVote.js"
import { type FetchMockRequest, fetchMockCreate, fetchMockJson } from "./fetchMock.js"

/** The admin token must never leak into anonymous visitor calls; it is set here to prove that. */
const config = stalwartClientConfig({ baseUrl: "https://mail.example.com", token: "API_admin_must_not_leak" })
if (!config.success) throw new Error("fixture config invalid")

const now = 1_800_000_000

const pollPage = {
  now,
  canonicalPath: "alice/team-sync",
  poll: {
    title: "Team sync",
    description: null,
    location: null,
    hasConference: false,
    organizer: { displayName: "Alice", avatar: null },
    kind: "times",
    options: [
      {
        key: "o1",
        start: 1_800_003_600,
        duration: 1800,
        date: null,
        description: null,
        location: null,
        revision: 1,
      },
    ],
    grid: null,
    timeZone: "Europe/Berlin",
    lockTimeZone: false,
    participation: "open",
    voterEmail: "required",
    verifyEmail: true,
    editPolicy: "own",
    allowIfNeedBe: true,
    blankIsNo: false,
    maxVotesPerVoter: null,
    deadline: null,
    allowComments: true,
    tentativeHolds: false,
    status: "open",
    closeReason: null,
    statusMessage: null,
    outcome: null,
    full: false,
  },
  responses: [],
  comments: [],
  me: null,
  signedIn: null,
  permissions: { vote: true, editAll: false, comment: true, organizer: false, delete: false },
  challenge: null,
}

const voteReply = {
  now,
  responseId: "r1",
  token: "t1",
  status: "awaitingVerification",
  verify: { token: "v1", expires: now + 600, email: "bob@example.com", heldUntil: 0 },
}

/** Replies keyed by the request path. Each mocked POST records its parsed JSON body. */
const replies: Record<string, unknown> = {
  "/api/poll/get": pollPage,
  "/api/poll/vote": voteReply,
  "/api/poll/verify": { ...voteReply, status: "responded", verify: null },
  "/api/poll/resend": voteReply,
  "/api/poll/comment": {
    now,
    comments: [{ author: "Bob", text: "Works for me", createdAt: now, responseId: null, isOrganizer: false }],
  },
  "/api/poll/recover": { now },
  "/api/poll/prefs": {
    now,
    title: "Team sync",
    followVotes: false,
    wantsReminders: false,
    wantsFinal: true,
    unsubscribed: false,
  },
  "/api/poll/organizer": { ...pollPage, reminded: 2, invited: [{ email: "carol@example.com", status: "sent" }] },
}

let mock: ReturnType<typeof fetchMockCreate> | undefined
afterEach(() => {
  mock?.restore()
  mock = undefined
})

/** Install a mock that answers the path from `replies`; `overrides` replaces the reply for one path. */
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

const pow = { challenge: "c1", nonce: 42 }

describe("visitor poll: anonymous POST /api/poll/* routes", () => {
  test("visitorPollGet posts path, token and lang without admin credentials", async () => {
    const m = apiMockCreate()
    const r = await visitorPollGet({ config: config.data, path: "alice/team-sync", token: "e1", lang: "de" })
    expect(r.success).toBe(true)
    if (r.success) expect(r.data.poll.title).toBe("Team sync")
    const sent = lastRequest(m)
    expect(sent.method).toBe("POST")
    expect(sent.path).toBe("/api/poll/get")
    expect(sent.body).toEqual({ path: "alice/team-sync", token: "e1", lang: "de" })
    expect(headerValue(sent.headers, "Authorization")).toBeUndefined()
  })

  test("visitorPollGet with a signed-in bearer sends only that bearer and omits unset optionals", async () => {
    const m = apiMockCreate()
    await visitorPollGet({ config: config.data, path: "alice/team-sync", bearer: "visitor-token" })
    const sent = lastRequest(m)
    expect(headerValue(sent.headers, "Authorization")).toBe("Bearer visitor-token")
    expect(sent.body).toEqual({ path: "alice/team-sync" })
  })

  test("visitorPollVote maps votes, availability flags and PoW in camelCase", async () => {
    const m = apiMockCreate()
    const r = await visitorPollVote({
      config: config.data,
      path: "alice/team-sync",
      name: "Bob",
      email: "bob@example.com",
      votes: { o1: "yes", o2: "ifNeedBe", o3: "no" },
      followVotes: true,
      wantsReminders: false,
      wantsFinal: true,
      holds: true,
      locale: "de",
      pow,
    })
    expect(r.success).toBe(true)
    if (r.success) expect(r.data.verify?.token).toBe("v1")
    const sent = lastRequest(m)
    expect(sent.path).toBe("/api/poll/vote")
    expect(sent.body).toEqual({
      path: "alice/team-sync",
      name: "Bob",
      email: "bob@example.com",
      votes: { o1: "yes", o2: "ifNeedBe", o3: "no" },
      followVotes: true,
      wantsReminders: false,
      wantsFinal: true,
      holds: true,
      locale: "de",
      pow,
    })
    expect(headerValue(sent.headers, "Authorization")).toBeUndefined()
  })

  test("visitorPollVote declines with decline and sends the signed-in bearer", async () => {
    const m = apiMockCreate()
    await visitorPollVote({
      config: config.data,
      path: "alice/team-sync",
      token: "e1",
      responseId: "r2",
      decline: true,
      bearer: "visitor-token",
    })
    const sent = lastRequest(m)
    expect(sent.body).toEqual({ path: "alice/team-sync", token: "e1", responseId: "r2", decline: true })
    expect(headerValue(sent.headers, "Authorization")).toBe("Bearer visitor-token")
  })

  test("visitorPollVerify sends the verify token and code and never a bearer", async () => {
    const m = apiMockCreate()
    const r = await visitorPollVerify({ config: config.data, token: "v1", code: "123456" })
    expect(r.success).toBe(true)
    const sent = lastRequest(m)
    expect(sent.path).toBe("/api/poll/verify")
    expect(sent.body).toEqual({ token: "v1", code: "123456" })
    expect(headerValue(sent.headers, "Authorization")).toBeUndefined()
  })

  test("visitorPollResend sends the verify token and PoW", async () => {
    const m = apiMockCreate()
    await visitorPollResend({ config: config.data, token: "v1", pow })
    expect(lastRequest(m).path).toBe("/api/poll/resend")
    expect(lastRequest(m).body).toEqual({ token: "v1", pow })
  })

  test("visitorPollComment posts text, token and PoW, and returns the comment list", async () => {
    const m = apiMockCreate()
    const r = await visitorPollComment({
      config: config.data,
      path: "alice/team-sync",
      token: "e1",
      text: "Works for me",
      pow,
      bearer: "visitor-token",
    })
    expect(r.success).toBe(true)
    if (r.success) expect(r.data.comments[0]?.text).toBe("Works for me")
    const sent = lastRequest(m)
    expect(sent.path).toBe("/api/poll/comment")
    expect(sent.body).toEqual({ path: "alice/team-sync", token: "e1", text: "Works for me", pow })
    expect(headerValue(sent.headers, "Authorization")).toBe("Bearer visitor-token")
  })

  test("visitorPollRecover sends the email and PoW and replies with only the clock", async () => {
    const m = apiMockCreate()
    const r = await visitorPollRecover({ config: config.data, path: "alice/team-sync", email: "bob@example.com", pow })
    expect(r.success).toBe(true)
    if (r.success) expect(r.data).toEqual({ now })
    expect(lastRequest(m).path).toBe("/api/poll/recover")
    expect(lastRequest(m).body).toEqual({ path: "alice/team-sync", email: "bob@example.com", pow })
  })

  test("visitorPollPrefs sends only the preferences that are set, mute and unsubscribe included", async () => {
    const m = apiMockCreate()
    const r = await visitorPollPrefs({ config: config.data, token: "p1", wantsFinal: true, lang: "de" })
    expect(r.success).toBe(true)
    expect(lastRequest(m).path).toBe("/api/poll/prefs")
    expect(lastRequest(m).body).toEqual({ token: "p1", wantsFinal: true, lang: "de" })

    await visitorPollPrefs({ config: config.data, token: "p1", mute: true, unsubscribeAll: true })
    expect(lastRequest(m).body).toEqual({ token: "p1", mute: true, unsubscribeAll: true })
  })

  test("visitorPollOrganizer sends the action, its fields and the organizer bearer", async () => {
    const m = apiMockCreate()
    const r = await visitorPollOrganizer({
      config: config.data,
      path: "alice/team-sync",
      action: "invite",
      emails: ["carol@example.com"],
      bearer: "organizer-token",
    })
    expect(r.success).toBe(true)
    if (r.success && "invited" in r.data) expect(r.data.invited?.[0]?.status).toBe("sent")
    const sent = lastRequest(m)
    expect(sent.path).toBe("/api/poll/organizer")
    expect(sent.body).toEqual({ path: "alice/team-sync", action: "invite", emails: ["carol@example.com"] })
    expect(headerValue(sent.headers, "Authorization")).toBe("Bearer organizer-token")
  })

  test("visitorPollOrganizer finalize maps camelCase invitee and RSVP fields", async () => {
    const m = apiMockCreate()
    await visitorPollOrganizer({
      config: config.data,
      path: "alice/team-sync",
      action: "finalize",
      option: "o1",
      invitees: ["bob@example.com"],
      optionalInvitees: ["carol@example.com"],
      presetRsvp: false,
      notifyOthers: true,
      calendarId: "cal1",
      bearer: "organizer-token",
    })
    expect(lastRequest(m).body).toEqual({
      path: "alice/team-sync",
      action: "finalize",
      option: "o1",
      invitees: ["bob@example.com"],
      optionalInvitees: ["carol@example.com"],
      presetRsvp: false,
      notifyOthers: true,
      calendarId: "cal1",
    })
  })
})

describe("visitor poll: validation and errors", () => {
  test("an unknown vote answer is rejected locally", async () => {
    const m = apiMockCreate()
    const r = await visitorPollVote({
      config: config.data,
      path: "alice/team-sync",
      votes: { o1: "maybe" as never },
    })
    expect(r.success).toBe(false)
    expect(m.requests).toHaveLength(0)
  })

  test("an unknown organizer action is rejected locally", async () => {
    const m = apiMockCreate()
    const r = await visitorPollOrganizer({
      config: config.data,
      path: "alice/team-sync",
      action: "explode" as never,
      bearer: "organizer-token",
    })
    expect(r.success).toBe(false)
    expect(m.requests).toHaveLength(0)
  })

  test("an empty comment is rejected locally", async () => {
    const m = apiMockCreate()
    const r = await visitorPollComment({ config: config.data, path: "alice/team-sync", text: "", pow })
    expect(r.success).toBe(false)
    expect(m.requests).toHaveLength(0)
  })

  test("an empty recover email is rejected locally", async () => {
    const m = apiMockCreate()
    const r = await visitorPollRecover({ config: config.data, path: "alice/team-sync", email: "" })
    expect(r.success).toBe(false)
    expect(m.requests).toHaveLength(0)
  })

  test("a non-integer organizer start is rejected locally", async () => {
    const m = apiMockCreate()
    const r = await visitorPollOrganizer({
      config: config.data,
      path: "alice/team-sync",
      action: "finalize",
      start: 1.5,
      bearer: "organizer-token",
    })
    expect(r.success).toBe(false)
    expect(m.requests).toHaveLength(0)
  })

  test("a wrong verification code surfaces the server error body as a failed result", async () => {
    apiMockCreate({
      "/api/poll/verify": { status: 400, body: { error: "wrongCode", now, attemptsLeft: 2 } },
    })
    const r = await visitorPollVerify({ config: config.data, token: "v1", code: "000000" })
    expect(r.success).toBe(false)
  })

  test("an expired verify token surfaces as a failed result", async () => {
    apiMockCreate({ "/api/poll/verify": { status: 410, body: { error: "expired", now } } })
    const r = await visitorPollVerify({ config: config.data, token: "v1", code: "123456" })
    expect(r.success).toBe(false)
  })

  test("a rate-limited resend surfaces as a failed result", async () => {
    apiMockCreate({ "/api/poll/resend": { status: 429, body: { error: "rateLimited", now, retryAfter: 60 } } })
    const r = await visitorPollResend({ config: config.data, token: "v1", pow })
    expect(r.success).toBe(false)
  })

  test("an organizer call with a stale bearer surfaces signInRequired on visitorError", async () => {
    apiMockCreate({
      "/api/poll/organizer": { status: 401, body: { error: "signInRequired", now, audience: "signedIn" } },
    })
    const r = await visitorPollOrganizer({
      config: config.data,
      path: "alice/team-sync",
      action: "close",
      bearer: "stale-token",
    })
    expect(r.success).toBe(false)
    if (r.success) return
    expect(r.visitorError?.error).toBe("signInRequired")
    expect(r.visitorError?.audience).toBe("signedIn")
  })

  test("a reply without `now` is rejected as an unexpected shape", async () => {
    apiMockCreate({ "/api/poll/get": { status: 200, body: { poll: pollPage.poll } } })
    const r = await visitorPollGet({ config: config.data, path: "alice/team-sync" })
    expect(r.success).toBe(false)
  })
})
