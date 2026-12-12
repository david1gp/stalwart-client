import * as a from "valibot"
import { createResult, createResultError, type PromiseResult } from "#result"
import { jmapHttpRequest } from "../jmap/jmapHttpRequest.js"
import type { PublicBrand } from "./PublicBrand.js"
import { type PublicBrandGetOptions, publicBrandGetOptionsSchema } from "./publicBrandGetOptionsSchema.js"

const paletteSchema = a.object({
  primary: a.string(),
  primaryHover: a.string(),
  primaryText: a.string(),
  ink: a.string(),
  tint: a.string(),
  tintStrong: a.string(),
})

const publicBrandSchema = a.object({
  displayName: a.optional(a.string()),
  logo: a.optional(a.string()),
  logoDark: a.optional(a.string()),
  icon: a.optional(a.string()),
  style: a.optional(
    a.object({
      accentColor: a.optional(a.string()),
      accentColorDark: a.optional(a.string()),
      light: a.optional(paletteSchema),
      dark: a.optional(paletteSchema),
      font: a.optional(a.picklist(["inter", "plusJakartaSans", "system"])),
      corners: a.optional(a.picklist(["pill", "rounded", "sharp"])),
      colorScheme: a.optional(a.picklist(["auto", "dark", "light"])),
    }),
  ),
  footerText: a.optional(a.string()),
  links: a.array(
    a.object({
      kind: a.picklist([
        "privacy",
        "imprint",
        "terms",
        "accessibility",
        "cookies",
        "support",
        "contact",
        "abuse",
        "other",
      ]),
      label: a.string(),
      url: a.string(),
    }),
  ),
  cookieNotice: a.optional(a.string()),
  hidePoweredBy: a.boolean(),
  poweredBy: a.optional(a.string()),
})

/**
 * `GET /branding` — the public brand for a host or an RSVP token
 * (`crates/http/src/branding.rs`, route `crates/http/src/request.rs:780`). Anonymous,
 * rate-limited like other anonymous requests, and cacheable (`ETag`,
 * `Cache-Control: public, max-age=300`). Community builds return the display name,
 * footer, links and powered-by line; enterprise adds images and style.
 */
export async function publicBrandGet(options: PublicBrandGetOptions): PromiseResult<PublicBrand> {
  const op = "publicBrandGet"
  const parsed = a.safeParse(publicBrandGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const raw = await jmapHttpRequest<unknown>({
    config: parsed.output.config,
    method: "GET",
    path: "/branding",
    query: { domain: parsed.output.domain, lang: parsed.output.lang, rsvp: parsed.output.rsvp },
    auth: false,
  })
  if (!raw.success) return raw
  const body = a.safeParse(publicBrandSchema, raw.data)
  if (!body.success) {
    return createResultError(op, "Unexpected public brand response shape", JSON.stringify(raw.data))
  }
  return createResult(body.output)
}
