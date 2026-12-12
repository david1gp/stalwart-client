import { afterEach, describe, expect, test } from "bun:test"
import { buildApplication, buildRouteMap, run } from "@stricli/core"
import { stalwartClientApp } from "../src/cli/cliApp.js"
import { stalwartClientConfig } from "../src/client/stalwartClientConfig.js"
import { publicBrandCommands } from "../src/branding/cli/publicBrandCommands.js"
import { publicBrandGet } from "../src/branding/publicBrandGet.js"
import { fetchMockCreate, fetchMockJson } from "./fetchMock.js"

const config = stalwartClientConfig({ baseUrl: "https://mail.example.com", token: "API_x" })
if (!config.success) throw new Error("fixture config invalid")

/** Community `PublicBrand` as `crates/common/src/brand/public.rs` serializes it without enterprise features. */
const communityBrand = {
  displayName: "Acme Mail",
  footerText: "Acme GmbH, HRB 1234",
  links: [
    { kind: "privacy", label: "Privacy", url: "https://acme.example/privacy" },
    { kind: "terms", label: "Terms", url: "https://acme.example/terms" },
  ],
  cookieNotice: "We use essential cookies only.",
  hidePoweredBy: false,
  poweredBy: "Powered by Stalwart",
}

/** Enterprise `PublicBrand` with images (server paths) and a style. */
const enterpriseBrand = {
  displayName: "Acme Mail",
  logo: "/branding/image/s/logo/00000000000000ab",
  logoDark: "/branding/image/s/logoDark/00000000000000ac",
  icon: "/branding/image/s/icon/00000000000000ad",
  style: {
    accentColor: "#0a5cd6",
    light: {
      primary: "#0a5cd6",
      primaryHover: "#084aae",
      primaryText: "#ffffff",
      ink: "#111827",
      tint: "#eef4ff",
      tintStrong: "#d7e5ff",
    },
    font: "plusJakartaSans",
    corners: "rounded",
    colorScheme: "auto",
  },
  links: [],
  hidePoweredBy: true,
}

describe("publicBrandGet sends an anonymous GET /branding", () => {
  let mock: ReturnType<typeof fetchMockCreate> | undefined
  afterEach(() => {
    mock?.restore()
    mock = undefined
  })

  test("sends no Authorization header and no query when no options are given", async () => {
    mock = fetchMockCreate(() => fetchMockJson(communityBrand))
    const r = await publicBrandGet({ config: config.data })
    expect(r.success).toBe(true)
    const request = mock.requests[0]
    expect(request?.method).toBe("GET")
    expect(new URL(request?.url ?? "").pathname).toBe("/branding")
    expect(new URL(request?.url ?? "").search).toBe("")
    const headerNames = Object.keys(request?.headers ?? {}).map((name) => name.toLowerCase())
    expect(headerNames).not.toContain("authorization")
  })

  test("passes domain, lang and rsvp as query parameters", async () => {
    mock = fetchMockCreate(() => fetchMockJson(communityBrand))
    const r = await publicBrandGet({
      config: config.data,
      domain: "mail.acme.example",
      lang: "de",
      rsvp: "tok en/1",
    })
    expect(r.success).toBe(true)
    const url = new URL(mock.requests[0]?.url ?? "")
    expect(url.pathname).toBe("/branding")
    expect(url.searchParams.get("domain")).toBe("mail.acme.example")
    expect(url.searchParams.get("lang")).toBe("de")
    expect(url.searchParams.get("rsvp")).toBe("tok en/1")
  })

  test("skips absent query parameters", async () => {
    mock = fetchMockCreate(() => fetchMockJson(communityBrand))
    await publicBrandGet({ config: config.data, lang: "fr" })
    const url = new URL(mock.requests[0]?.url ?? "")
    expect([...url.searchParams.keys()]).toEqual(["lang"])
  })
})

describe("publicBrandGet parses the community and enterprise brand", () => {
  let mock: ReturnType<typeof fetchMockCreate> | undefined
  afterEach(() => {
    mock?.restore()
    mock = undefined
  })

  test("returns display name, footer, links and the powered-by line", async () => {
    mock = fetchMockCreate(() => fetchMockJson(communityBrand))
    const r = await publicBrandGet({ config: config.data })
    expect(r.success).toBe(true)
    if (r.success) {
      expect(r.data.displayName).toBe("Acme Mail")
      expect(r.data.links.map((link) => link.kind)).toEqual(["privacy", "terms"])
      expect(r.data.hidePoweredBy).toBe(false)
      expect(r.data.logo).toBeUndefined()
      expect(r.data.style).toBeUndefined()
    }
  })

  test("returns enterprise image paths and style", async () => {
    mock = fetchMockCreate(() => fetchMockJson(enterpriseBrand))
    const r = await publicBrandGet({ config: config.data, domain: "acme.example" })
    expect(r.success).toBe(true)
    if (r.success) {
      expect(r.data.logo).toBe("/branding/image/s/logo/00000000000000ab")
      expect(r.data.style?.light?.primary).toBe("#0a5cd6")
      expect(r.data.style?.font).toBe("plusJakartaSans")
      expect(r.data.style?.corners).toBe("rounded")
    }
  })

  test("rejects a link kind the server does not define", async () => {
    mock = fetchMockCreate(() =>
      fetchMockJson({ ...communityBrand, links: [{ kind: "careers", label: "Jobs", url: "https://x.example" }] }),
    )
    const r = await publicBrandGet({ config: config.data })
    expect(r.success).toBe(false)
  })

  test("rejects a response without the required hidePoweredBy flag", async () => {
    mock = fetchMockCreate(() => fetchMockJson({ links: [] }))
    const r = await publicBrandGet({ config: config.data })
    expect(r.success).toBe(false)
  })

  test("surfaces a non-2xx response as a ResultErr", async () => {
    mock = fetchMockCreate(() => fetchMockJson({ detail: "rate limited", status: 429 }, 429, "Too Many Requests"))
    const r = await publicBrandGet({ config: config.data })
    expect(r.success).toBe(false)
    if (!r.success) expect(r.statusCode).toBe(429)
  })
})

describe("publicBrandGet rejects invalid options without a request", () => {
  let mock: ReturnType<typeof fetchMockCreate> | undefined
  afterEach(() => {
    mock?.restore()
    mock = undefined
  })

  test("an empty domain fails validation before any request", async () => {
    mock = fetchMockCreate(() => fetchMockJson(communityBrand))
    const r = await publicBrandGet({ config: config.data, domain: "" })
    expect(r.success).toBe(false)
    expect(mock.requests).toHaveLength(0)
  })
})

describe("publicBrand CLI route map", () => {
  let mock: ReturnType<typeof fetchMockCreate> | undefined
  afterEach(() => {
    mock?.restore()
    mock = undefined
  })

  const app = buildApplication(
    buildRouteMap({
      routes: { "public-brand": publicBrandCommands },
      docs: { brief: "publicBrand smoke test app" },
    }),
    { name: "public-brand-smoke", versionInfo: { currentVersion: "0.0.0-test" } },
  )

  async function runCapture(argv: string[]): Promise<string> {
    const lines: string[] = []
    const context = {
      process: {
        stdout: { write: (chunk: string) => void lines.push(chunk) },
        stderr: { write: () => true },
        env: {},
      },
    }
    await run(app, argv, context as never)
    return lines.join("")
  }

  test("public-brand get --domain prints the brand JSON anonymously", async () => {
    mock = fetchMockCreate(() => fetchMockJson(communityBrand))
    const out = await runCapture([
      "public-brand",
      "get",
      "--baseUrl",
      "https://mail.example.com",
      "--domain",
      "acme.example",
    ])
    expect(JSON.parse(out).displayName).toBe("Acme Mail")
    const url = new URL(mock.requests[0]?.url ?? "")
    expect(url.pathname).toBe("/branding")
    expect(url.searchParams.get("domain")).toBe("acme.example")
  })
})

describe("public-brand CLI registration through the real app", () => {
  let mock: ReturnType<typeof fetchMockCreate> | undefined
  afterEach(() => {
    mock?.restore()
    mock = undefined
  })

  test("top-level public-brand get is registered and fetches anonymous GET /branding", async () => {
    mock = fetchMockCreate(() => fetchMockJson(communityBrand))
    const lines: string[] = []
    const context = {
      process: {
        stdout: { write: (chunk: string) => void lines.push(chunk) },
        stderr: { write: () => true },
        env: {},
      },
    }
    await run(
      stalwartClientApp,
      ["public-brand", "get", "--baseUrl", "https://mail.example.com", "--domain", "acme.example"],
      context as never,
    )
    expect(JSON.parse(lines.join("")).displayName).toBe("Acme Mail")
    const request = mock.requests[0]
    expect(request?.method).toBe("GET")
    const url = new URL(request?.url ?? "")
    expect(url.pathname).toBe("/branding")
    expect(url.searchParams.get("domain")).toBe("acme.example")
    const headerNames = Object.keys(request?.headers ?? {}).map((name) => name.toLowerCase())
    expect(headerNames).not.toContain("authorization")
  })
})
