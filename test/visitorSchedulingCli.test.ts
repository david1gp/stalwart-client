import { describe, expect, test } from "bun:test"
import { buildApplication, type CommandContext, type RouteMap, run } from "@stricli/core"
import { visitorBookingCommands } from "../src/visitorScheduling/booking/cli/visitorBookingCommands.js"
import { visitorPollCommands } from "../src/visitorScheduling/poll/cli/visitorPollCommands.js"
import { visitorPowCommands } from "../src/visitorScheduling/pow/cli/visitorPowCommands.js"
import { visitorSigninCommands } from "../src/visitorScheduling/signin/cli/visitorSigninCommands.js"
import { type FetchMockRequest, fetchMockCreate, fetchMockJson } from "./fetchMock.js"

type RouteEntries = { name: { original: string }; target: { getAllEntries?: () => RouteEntries[] } }[]

function routePaths(map: RouteMap<CommandContext>, prefix: string[] = []): string[] {
  const entries = map.getAllEntries() as unknown as RouteEntries
  return entries.flatMap((entry) => {
    const path = [...prefix, entry.name.original]
    if (entry.target.getAllEntries === undefined) return [path.join(" ")]
    return routePaths(entry.target as unknown as RouteMap<CommandContext>, path)
  })
}

const now = 1_800_000_000

/** Replies keyed by request path; every visitor route answers with the server clock at least. */
const replies: Record<string, unknown> = {
  "/api/pow": { now, challenge: "c1", difficulty: 16, expires: now + 300 },
  "/api/booking/hold": { now, hold: "h1", expires: now + 600, start: 1_800_003_600, end: 1_800_005_400, host: null },
  "/api/booking/busy": { now, busy: [{ start: 1, end: 2, tentative: false }] },
  "/api/booking/book": { now, status: "awaitingVerification", manage: null, verify: null, booking: null },
  "/api/poll/get": { now, canonicalPath: "alice/team-sync" },
  "/api/poll/vote": { now, responseId: "r1", token: null, status: "pending", verify: null },
  "/api/poll/organizer": { now },
  "/api/signin/discover": { now, provider: "local", issuer: "https://mail.example.com" },
}

/** The admin token is set in the environment on purpose: visitor calls must never send it. */
const ADMIN_TOKEN = "API_admin_must_not_leak"

async function runVisitor(
  map: RouteMap<CommandContext>,
  name: string,
  inputs: string[],
): Promise<{ stdout: string; sent: FetchMockRequest[] }> {
  const mock = fetchMockCreate((request) => {
    const path = new URL(request.url).pathname
    const reply = replies[path]
    return reply === undefined ? fetchMockJson({ error: "notAvailable", now }, 404) : fetchMockJson(reply)
  })
  let stdout = ""
  const previousToken = process.env.STALWART_TOKEN
  process.env.STALWART_TOKEN = ADMIN_TOKEN
  const app = buildApplication(map, { name, versionInfo: { currentVersion: "0.0.0-test" } })
  try {
    await run(app, inputs, {
      process: {
        stdout: { write: (text: string) => (stdout += text) },
        stderr: { write: () => {} },
      },
    } as never)
    return { stdout, sent: mock.requests }
  } finally {
    mock.restore()
    if (previousToken === undefined) delete process.env.STALWART_TOKEN
    else process.env.STALWART_TOKEN = previousToken
  }
}

/** Every request must be free of the admin token, in headers and in the body. */
function expectNoAdminToken(sent: FetchMockRequest[]) {
  for (const request of sent) {
    expect(JSON.stringify(request.headers)).not.toContain(ADMIN_TOKEN)
    expect(String(request.body)).not.toContain(ADMIN_TOKEN)
  }
}

function lastBody(sent: FetchMockRequest[]): Record<string, unknown> {
  const request = sent.at(-1)
  if (request === undefined) throw new Error("no request was sent")
  return JSON.parse(String(request.body)) as Record<string, unknown>
}

const BASE = ["--baseUrl", "https://mail.example.com"]

describe("visitor scheduling CLI: command tree", () => {
  test("all 24 visitor operations are reachable as commands", () => {
    const booking = routePaths(visitorBookingCommands as unknown as RouteMap<CommandContext>).map(
      (path) => `visitor-booking ${path}`,
    )
    const poll = routePaths(visitorPollCommands as unknown as RouteMap<CommandContext>).map(
      (path) => `visitor-poll ${path}`,
    )
    const signin = routePaths(visitorSigninCommands as unknown as RouteMap<CommandContext>).map(
      (path) => `visitor-signin ${path}`,
    )
    const pow = routePaths(visitorPowCommands as unknown as RouteMap<CommandContext>).map(
      (path) => `visitor-pow ${path}`,
    )
    expect(booking.sort()).toEqual(
      [
        "page",
        "slots",
        "hold",
        "book",
        "verify",
        "resend",
        "manage",
        "reschedule",
        "cancel",
        "prefs",
        "export",
        "erase",
        "busy",
      ]
        .map((name) => `visitor-booking ${name}`)
        .sort(),
    )
    expect(poll.sort()).toEqual(
      ["get", "vote", "verify", "resend", "comment", "recover", "prefs", "organizer"]
        .map((name) => `visitor-poll ${name}`)
        .sort(),
    )
    expect(signin.sort()).toEqual(["visitor-signin discover", "visitor-signin token"])
    expect(pow).toEqual(["visitor-pow challenge"])
    expect(booking.length + poll.length + signin.length + pow.length).toBe(24)
  })
})

describe("visitor scheduling CLI: anonymous calls", () => {
  test("pow challenge posts path and action and never sends the admin token", async () => {
    const { stdout, sent } = await runVisitor(visitorPowCommands as unknown as RouteMap<CommandContext>, "pow-cli", [
      "challenge",
      ...BASE,
      "--path",
      "alice/team-sync",
      "--action",
      "vote",
    ])
    expect(sent).toHaveLength(1)
    expect(sent[0]?.method).toBe("POST")
    expect(new URL(sent[0]?.url ?? "").pathname).toBe("/api/pow")
    expect(lastBody(sent)).toEqual({ path: "alice/team-sync", action: "vote" })
    expect(Object.keys(sent[0]?.headers ?? {}).some((k) => k.toLowerCase() === "authorization")).toBe(false)
    expectNoAdminToken(sent)
    expect(JSON.parse(stdout)).toMatchObject({ challenge: "c1", difficulty: 16 })
  })

  test("signin discover sends the email and no Authorization header", async () => {
    const { stdout, sent } = await runVisitor(
      visitorSigninCommands as unknown as RouteMap<CommandContext>,
      "signin-cli",
      ["discover", ...BASE, "--email", "bob@example.com"],
    )
    expect(lastBody(sent)).toEqual({ email: "bob@example.com" })
    expectNoAdminToken(sent)
    expect(JSON.parse(stdout)).toMatchObject({ provider: "local" })
  })
})

describe("visitor scheduling CLI: JSON flags", () => {
  test("hold parses --powJson into the pow solution and passes the start and duration", async () => {
    const { sent } = await runVisitor(visitorBookingCommands as unknown as RouteMap<CommandContext>, "booking-cli", [
      "hold",
      ...BASE,
      "--path",
      "alice/intro",
      "--start",
      "1800003600",
      "--duration",
      "1800",
      "--powJson",
      '{"challenge":"c1","nonce":42}',
    ])
    expect(new URL(sent[0]?.url ?? "").pathname).toBe("/api/booking/hold")
    expect(lastBody(sent)).toEqual({
      path: "alice/intro",
      start: 1_800_003_600,
      duration: 1800,
      pow: { challenge: "c1", nonce: 42 },
    })
  })

  test("book parses --answersJson and --locationJson and forwards the bearer as Authorization", async () => {
    const { sent } = await runVisitor(visitorBookingCommands as unknown as RouteMap<CommandContext>, "booking-cli", [
      "book",
      ...BASE,
      "--hold",
      "h1",
      "--name",
      "Bob",
      "--email",
      "bob@example.com",
      "--guests",
      "carol@example.com,dan@example.com",
      "--answersJson",
      '[{"key":"topic","values":["demo"]}]',
      "--locationJson",
      '{"key":"video"}',
      "--consent",
      "--bearer",
      "visitor-token",
    ])
    expect(lastBody(sent)).toEqual({
      hold: "h1",
      name: "Bob",
      email: "bob@example.com",
      guests: ["carol@example.com", "dan@example.com"],
      answers: [{ key: "topic", values: ["demo"] }],
      location: { key: "video" },
      consent: true,
    })
    const headers = sent[0]?.headers ?? {}
    const auth = Object.entries(headers).find(([k]) => k.toLowerCase() === "authorization")?.[1]
    expect(auth).toBe("Bearer visitor-token")
  })

  test("poll get sends no edit token when none is given, never the admin token", async () => {
    const { sent } = await runVisitor(visitorPollCommands as unknown as RouteMap<CommandContext>, "poll-cli", [
      "get",
      ...BASE,
      "--path",
      "alice/team-sync",
    ])
    expect(new URL(sent[0]?.url ?? "").pathname).toBe("/api/poll/get")
    expect(lastBody(sent)).toEqual({ path: "alice/team-sync" })
    expectNoAdminToken(sent)
  })

  test("poll vote parses --votesJson into the per-option answers", async () => {
    const { sent } = await runVisitor(visitorPollCommands as unknown as RouteMap<CommandContext>, "poll-cli", [
      "vote",
      ...BASE,
      "--path",
      "alice/team-sync",
      "--name",
      "Bob",
      "--email",
      "bob@example.com",
      "--votesJson",
      '{"o1":"yes","o2":"ifNeedBe"}',
    ])
    expect(new URL(sent[0]?.url ?? "").pathname).toBe("/api/poll/vote")
    expect(lastBody(sent)).toEqual({
      path: "alice/team-sync",
      name: "Bob",
      email: "bob@example.com",
      votes: { o1: "yes", o2: "ifNeedBe" },
    })
    expectNoAdminToken(sent)
  })
})

describe("visitor scheduling CLI: bearer-only calls", () => {
  test("busy sends the signed-in visitor's token as Bearer and the window in seconds", async () => {
    const { stdout, sent } = await runVisitor(
      visitorBookingCommands as unknown as RouteMap<CommandContext>,
      "busy-cli",
      ["busy", ...BASE, "--from", "1800000000", "--to", "1800086400", "--bearer", "host-token"],
    )
    expect(new URL(sent[0]?.url ?? "").pathname).toBe("/api/booking/busy")
    expect(lastBody(sent)).toEqual({ from: 1_800_000_000, to: 1_800_086_400 })
    const auth = Object.entries(sent[0]?.headers ?? {}).find(([k]) => k.toLowerCase() === "authorization")?.[1]
    expect(auth).toBe("Bearer host-token")
    expect(JSON.parse(stdout)).toMatchObject({ busy: [{ start: 1, end: 2, tentative: false }] })
  })

  test("organizer forwards the action and emails with the organizer bearer", async () => {
    const { sent } = await runVisitor(visitorPollCommands as unknown as RouteMap<CommandContext>, "poll-cli", [
      "organizer",
      ...BASE,
      "--path",
      "alice/team-sync",
      "--action",
      "invite",
      "--emails",
      "carol@example.com",
      "--bearer",
      "organizer-token",
    ])
    expect(lastBody(sent)).toEqual({ path: "alice/team-sync", action: "invite", emails: ["carol@example.com"] })
    const auth = Object.entries(sent[0]?.headers ?? {}).find(([k]) => k.toLowerCase() === "authorization")?.[1]
    expect(auth).toBe("Bearer organizer-token")
  })
})
