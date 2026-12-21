import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import { jmapHttpRequest } from "../jmap/jmapHttpRequest.js"
import { type CalendarRsvpPageOptions, calendarRsvpPageOptionsSchema } from "./calendarRsvpPageOptionsSchema.js"

/**
 * `GET /rsvp` — the built-in RSVP web page (`crates/http/src/request.rs`, Stalwart v1.3.0+).
 * Invitation links carry the token in the fragment (`/rsvp#i=…`). The server sends the page as
 * `text/html`, so the HTTP stack decodes any content encoding. There is no custom page override
 * (the `httpRsvpTemplate` setting was removed). The brand for an invitation's RSVP token is
 * returned by `GET /branding?rsvp=` (`publicBrandGet`). Returns the raw page bytes. Anonymous.
 * `GET /calendar/rsvp?i=…` is only a 303 redirect for links sent before v1.3.0; use `/rsvp` instead.
 */
export async function calendarRsvpPage(options: CalendarRsvpPageOptions): PromiseResult<Uint8Array> {
  const op = "calendarRsvpPage"
  const parsed = a.safeParse(calendarRsvpPageOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return jmapHttpRequest({
    config: parsed.output.config,
    method: "GET",
    path: "/rsvp",
    responseType: "bytes",
    auth: false,
  })
}
