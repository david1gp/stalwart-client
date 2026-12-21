import { afterEach, describe, expect, test } from "bun:test"
import { stalwartClientConfig } from "../src/client/stalwartClientConfig.js"
import { bookingGet } from "../src/registry/scheduling/bookingGet.js"
import { bookingPageQuery } from "../src/registry/scheduling/bookingPageQuery.js"
import { bookingPageSet } from "../src/registry/scheduling/bookingPageSet.js"
import { bookingProfileGet } from "../src/registry/scheduling/bookingProfileGet.js"
import { bookingProfileSet } from "../src/registry/scheduling/bookingProfileSet.js"
import { bookingQuery } from "../src/registry/scheduling/bookingQuery.js"
import { bookingSet } from "../src/registry/scheduling/bookingSet.js"
import { bookingSlotGet } from "../src/registry/scheduling/bookingSlotGet.js"
import { bookingSlotQuery } from "../src/registry/scheduling/bookingSlotQuery.js"
import { pollGet } from "../src/registry/scheduling/pollGet.js"
import { pollResponseQuery } from "../src/registry/scheduling/pollResponseQuery.js"
import { pollSet } from "../src/registry/scheduling/pollSet.js"
import { publicOptOutSet } from "../src/registry/scheduling/publicOptOutSet.js"
import { videoProviderQuery } from "../src/registry/scheduling/videoProviderQuery.js"
import { videoProviderSet } from "../src/registry/scheduling/videoProviderSet.js"
import { fetchMockCreate, fetchMockJson } from "./fetchMock.js"
import { jmapTestSessionCreate } from "./jmapTestSession.js"

const config = stalwartClientConfig({ baseUrl: "https://mail.example.com", username: "admin", password: "pw" })
if (!config.success) throw new Error("fixture config invalid")

type SentCall = { using: string[]; methodCalls: [string, Record<string, unknown>, string][] }

let mock: ReturnType<typeof fetchMockCreate> | undefined
afterEach(() => {
  mock?.restore()
  mock = undefined
})

function sentMockCreate() {
  const sent: SentCall[] = []
  mock = fetchMockCreate((request) => {
    if (new URL(request.url).pathname === "/jmap/session") return fetchMockJson(jmapTestSessionCreate())
    const body = JSON.parse(String(request.body)) as SentCall
    sent.push(body)
    const methodName = String(body.methodCalls[0]?.[0])
    const verb = methodName.split("/")[1]
    const payload =
      verb === "query"
        ? { ids: ["b1"], position: 0, queryState: "n" }
        : verb === "get"
          ? { list: [{ id: "b1" }], notFound: [] }
          : { created: { c1: { id: "new1" } }, updated: { b1: null }, destroyed: [] }
    return fetchMockJson({ methodResponses: [[methodName, payload, "c1"]], sessionState: "1" })
  })
  return sent
}

async function lastMethod(run: () => Promise<{ success: boolean }>): Promise<[string, Record<string, unknown>]> {
  const sent = sentMockCreate()
  const result = await run()
  expect(result.success).toBe(true)
  expect(sent).toHaveLength(1)
  expect(sent[0]?.using).toEqual(["urn:ietf:params:jmap:core", "urn:stalwart:jmap"])
  const call = sent[0]?.methodCalls[0]
  if (call === undefined) throw new Error("no method call sent")
  return [call[0], call[1]]
}

describe("scheduling registry: booking objects", () => {
  test("bookingGet fetches bookings by id", async () => {
    const [method, args] = await lastMethod(() => bookingGet({ config: config.data, ids: ["b1"] }))
    expect(method).toBe("x:Booking/get")
    expect(args).toEqual({ ids: ["b1"] })
  })

  test("bookingQuery filters bookings by page", async () => {
    const [method, args] = await lastMethod(() =>
      bookingQuery({ config: config.data, filter: { pageId: "p1" }, limit: 10 }),
    )
    expect(method).toBe("x:Booking/query")
    expect(args).toMatchObject({ filter: { pageId: "p1" }, limit: 10 })
  })

  test("bookingSet cancels a booking by patch", async () => {
    const [method, args] = await lastMethod(() =>
      bookingSet({ config: config.data, update: { b1: { status: "cancelled" } } }),
    )
    expect(method).toBe("x:Booking/set")
    expect(args).toEqual({ update: { b1: { status: "cancelled" } } })
  })

  test("bookingPageQuery and bookingPageSet use x:BookingPage", async () => {
    const [queryMethod] = await lastMethod(() => bookingPageQuery({ config: config.data }))
    expect(queryMethod).toBe("x:BookingPage/query")
    const [setMethod, setArgs] = await lastMethod(() =>
      bookingPageSet({ config: config.data, create: { p1: { name: "Intro call" } } }),
    )
    expect(setMethod).toBe("x:BookingPage/set")
    expect(setArgs).toEqual({ create: { p1: { name: "Intro call" } } })
  })

  test("bookingSlotGet and bookingSlotQuery read computed slots (no set)", async () => {
    const [getMethod] = await lastMethod(() => bookingSlotGet({ config: config.data, ids: ["s1"] }))
    expect(getMethod).toBe("x:BookingSlot/get")
    const filter = {
      pageId: "p1",
      duration: 1800000,
      startIsGreaterThanOrEqual: "2027-01-04T09:00:00Z",
      startIsLessThan: "2027-01-04T17:00:00Z",
    }
    const [queryMethod, queryArgs] = await lastMethod(() => bookingSlotQuery({ config: config.data, filter }))
    expect(queryMethod).toBe("x:BookingSlot/query")
    expect(queryArgs).toMatchObject({ filter })
  })
})

describe("scheduling registry: singleton booking profile", () => {
  test("bookingProfileGet reads the singleton", async () => {
    const [method, args] = await lastMethod(() => bookingProfileGet({ config: config.data }))
    expect(method).toBe("x:BookingProfile/get")
    expect(args).toEqual({ ids: ["singleton"] })
  })

  test("bookingProfileSet patches the singleton", async () => {
    const [method, args] = await lastMethod(() =>
      bookingProfileSet({ config: config.data, patch: { linkName: "alice" } }),
    )
    expect(method).toBe("x:BookingProfile/set")
    expect(args).toEqual({ update: { singleton: { linkName: "alice" } } })
  })
})

describe("scheduling registry: polls, responses, opt-outs and video providers", () => {
  test("pollGet and pollSet use x:Poll", async () => {
    const [getMethod, getArgs] = await lastMethod(() => pollGet({ config: config.data, ids: ["q1"] }))
    expect(getMethod).toBe("x:Poll/get")
    expect(getArgs).toEqual({ ids: ["q1"] })
    const [setMethod, setArgs] = await lastMethod(() =>
      pollSet({ config: config.data, update: { q1: { status: "closed" } } }),
    )
    expect(setMethod).toBe("x:Poll/set")
    expect(setArgs).toEqual({ update: { q1: { status: "closed" } } })
  })

  test("pollResponseQuery lists responses of a poll", async () => {
    const [method, args] = await lastMethod(() => pollResponseQuery({ config: config.data, filter: { pollId: "q1" } }))
    expect(method).toBe("x:PollResponse/query")
    expect(args).toMatchObject({ filter: { pollId: "q1" } })
  })

  test("publicOptOutSet creates an opt-out entry", async () => {
    const [method, args] = await lastMethod(() =>
      publicOptOutSet({ config: config.data, create: { o1: { email: "bob@example.com" } } }),
    )
    expect(method).toBe("x:PublicOptOut/set")
    expect(args).toEqual({ create: { o1: { email: "bob@example.com" } } })
  })

  test("videoProviderQuery and videoProviderSet use x:VideoProvider", async () => {
    const [queryMethod] = await lastMethod(() => videoProviderQuery({ config: config.data }))
    expect(queryMethod).toBe("x:VideoProvider/query")
    const [setMethod, setArgs] = await lastMethod(() => videoProviderSet({ config: config.data, destroy: ["v1"] }))
    expect(setMethod).toBe("x:VideoProvider/set")
    expect(setArgs).toEqual({ destroy: ["v1"] })
  })
})
