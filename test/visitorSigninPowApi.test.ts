import { afterEach, describe, expect, test } from "bun:test"
import { stalwartClientConfig } from "../src/client/stalwartClientConfig.js"
import { visitorPowChallenge } from "../src/visitorScheduling/pow/visitorPowChallenge.js"
import { visitorSigninDiscover } from "../src/visitorScheduling/signin/visitorSigninDiscover.js"
import { visitorSigninToken } from "../src/visitorScheduling/signin/visitorSigninToken.js"
import { type FetchMockRequest, fetchMockCreate, fetchMockJson } from "./fetchMock.js"

/** The admin token must never leak into anonymous visitor calls; it is set here to prove that. */
const config = stalwartClientConfig({ baseUrl: "https://mail.example.com", token: "API_admin_must_not_leak" })
if (!config.success) throw new Error("fixture config invalid")

const now = 1_800_000_000

/** A valid RFC 7636 verifier: 43 unreserved characters. */
const verifier = "dBjftJeZ4CVP-mB92K27uhbUJU1p1r_wW1gFWFOEjXk"

const replies: Record<string, unknown> = {
  "/api/pow": { now, challenge: "c1", difficulty: 16, expires: now + 300 },
  "/api/signin/discover": { now, provider: "local", issuer: "https://mail.example.com" },
  "/api/signin/token": { now, accessToken: "access-1", expiresIn: 3600 },
}

let mock: ReturnType<typeof fetchMockCreate> | undefined
afterEach(() => {
  mock?.restore()
  mock = undefined
})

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

describe("visitor pow: POST /api/pow", () => {
  test("visitorPowChallenge posts path and action and returns the flattened challenge", async () => {
    const m = apiMockCreate()
    const r = await visitorPowChallenge({ config: config.data, path: "alice/team-sync", action: "vote" })
    expect(r.success).toBe(true)
    if (r.success) {
      expect(r.data.challenge).toBe("c1")
      expect(r.data.difficulty).toBe(16)
      expect(r.data.expires).toBe(now + 300)
    }
    const sent = lastRequest(m)
    expect(sent.method).toBe("POST")
    expect(sent.path).toBe("/api/pow")
    expect(sent.body).toEqual({ path: "alice/team-sync", action: "vote" })
    expect(headerValue(sent.headers, "Authorization")).toBeUndefined()
  })

  test("visitorPowChallenge for a booking hold sends the private link when given", async () => {
    const m = apiMockCreate()
    await visitorPowChallenge({ config: config.data, path: "alice/intro", action: "hold", link: "L1" })
    expect(lastRequest(m).body).toEqual({ path: "alice/intro", action: "hold", link: "L1" })
  })

  test("an unknown PoW action is rejected locally", async () => {
    const m = apiMockCreate()
    const r = await visitorPowChallenge({ config: config.data, path: "alice", action: "login" as never })
    expect(r.success).toBe(false)
    expect(m.requests).toHaveLength(0)
  })

  test("an unresolvable target surfaces as a failed result", async () => {
    apiMockCreate({ "/api/pow": { status: 404, body: { error: "notAvailable", now } } })
    const r = await visitorPowChallenge({ config: config.data, path: "nobody/none", action: "comment" })
    expect(r.success).toBe(false)
  })
})

describe("visitor signin: POST /api/signin/discover", () => {
  test("a local domain answers provider local with the issuer", async () => {
    const m = apiMockCreate()
    const r = await visitorSigninDiscover({ config: config.data, email: "bob@example.com" })
    expect(r.success).toBe(true)
    if (r.success) {
      expect(r.data.provider).toBe("local")
      expect(r.data).toMatchObject({ issuer: "https://mail.example.com" })
    }
    const sent = lastRequest(m)
    expect(sent.path).toBe("/api/signin/discover")
    expect(sent.body).toEqual({ email: "bob@example.com" })
    expect(headerValue(sent.headers, "Authorization")).toBeUndefined()
  })

  test("an external domain answers provider external with endpoint, scope and resource", async () => {
    apiMockCreate({
      "/api/signin/discover": {
        status: 200,
        body: {
          now,
          provider: "external",
          issuer: "https://login.example.org",
          authorizationEndpoint: "https://login.example.org/authorize",
          scope: "openid profile",
          resource: null,
        },
      },
    })
    const r = await visitorSigninDiscover({ config: config.data, email: "carol@example.org" })
    expect(r.success).toBe(true)
    if (r.success && r.data.provider === "external") {
      expect(r.data.authorizationEndpoint).toBe("https://login.example.org/authorize")
      expect(r.data.scope).toBe("openid profile")
      expect(r.data.resource).toBeNull()
    } else {
      expect.unreachable("expected an external provider")
    }
  })

  test("an empty email is rejected locally", async () => {
    const m = apiMockCreate()
    const r = await visitorSigninDiscover({ config: config.data, email: "" })
    expect(r.success).toBe(false)
    expect(m.requests).toHaveLength(0)
  })
})

describe("visitor signin: POST /api/signin/token", () => {
  test("visitorSigninToken sends the code, verifier and issuer and returns the access token", async () => {
    const m = apiMockCreate()
    const r = await visitorSigninToken({
      config: config.data,
      email: "carol@example.org",
      code: "auth-code-1",
      verifier,
      iss: "https://login.example.org",
    })
    expect(r.success).toBe(true)
    if (r.success) {
      expect(r.data.accessToken).toBe("access-1")
      expect(r.data.expiresIn).toBe(3600)
    }
    const sent = lastRequest(m)
    expect(sent.method).toBe("POST")
    expect(sent.path).toBe("/api/signin/token")
    expect(sent.body).toEqual({
      email: "carol@example.org",
      code: "auth-code-1",
      verifier,
      iss: "https://login.example.org",
    })
    expect(headerValue(sent.headers, "Authorization")).toBeUndefined()
  })

  test("a null expiresIn is accepted and an omitted iss is not sent", async () => {
    const m = apiMockCreate({ "/api/signin/token": { status: 200, body: { now, accessToken: "a2", expiresIn: null } } })
    const r = await visitorSigninToken({ config: config.data, email: "carol@example.org", code: "c", verifier })
    expect(r.success).toBe(true)
    if (r.success) expect(r.data.expiresIn).toBeNull()
    expect(lastRequest(m).body).toEqual({ email: "carol@example.org", code: "c", verifier })
  })

  test("a verifier shorter than 43 characters is rejected locally", async () => {
    const m = apiMockCreate()
    const r = await visitorSigninToken({
      config: config.data,
      email: "carol@example.org",
      code: "c",
      verifier: "short",
    })
    expect(r.success).toBe(false)
    expect(m.requests).toHaveLength(0)
  })

  test("a verifier with characters outside the unreserved set is rejected locally", async () => {
    const m = apiMockCreate()
    const r = await visitorSigninToken({
      config: config.data,
      email: "carol@example.org",
      code: "c",
      verifier: `${verifier.slice(0, 42)}+`,
    })
    expect(r.success).toBe(false)
    expect(m.requests).toHaveLength(0)
  })

  test("an empty authorization code is rejected locally", async () => {
    const m = apiMockCreate()
    const r = await visitorSigninToken({ config: config.data, email: "carol@example.org", code: "", verifier })
    expect(r.success).toBe(false)
    expect(m.requests).toHaveLength(0)
  })

  test("a rejected authorization code surfaces as expired", async () => {
    apiMockCreate({ "/api/signin/token": { status: 410, body: { error: "expired", now } } })
    const r = await visitorSigninToken({ config: config.data, email: "carol@example.org", code: "c", verifier })
    expect(r.success).toBe(false)
  })
})
