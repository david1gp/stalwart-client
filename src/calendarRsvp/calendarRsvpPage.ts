import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import { jmapHttpRequest } from "../jmap/jmapHttpRequest.js"
import { calendarRsvpPageOptionsSchema, type CalendarRsvpPageOptions } from "./calendarRsvpPageOptionsSchema.js"

/**
 * `GET /calendar/rsvp` — the built-in RSVP web page (`crates/http/src/request.rs:683-692`).
 * The server sends it as `text/html` with `Content-Encoding: gzip` and `no-store`, so the
 * HTTP stack decodes it. Since Stalwart v1.2.4 there is no custom page override (the
 * `httpRsvpTemplate` setting was removed). The brand for an invitation's RSVP token is
 * returned by `GET /branding?rsvp=` (`publicBrandGet`). Only served while
 * `itip_http_rsvp_url` is set, otherwise the path falls through to 404. Returns the raw
 * page bytes. Anonymous.
 */
export async function calendarRsvpPage(options: CalendarRsvpPageOptions): PromiseResult<Uint8Array> {
  const op = "calendarRsvpPage"
  const parsed = a.safeParse(calendarRsvpPageOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return jmapHttpRequest({
    config: parsed.output.config,
    method: "GET",
    path: "/calendar/rsvp",
    responseType: "bytes",
    auth: false,
  })
}
