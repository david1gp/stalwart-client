import * as a from "valibot"
import { createResult, createResultError, type PromiseResult } from "#result"
import { jmapHttpRequest } from "../jmap/jmapHttpRequest.js"
import type { CalendarRsvpResponse } from "./CalendarRsvpResponse.js"
import { type CalendarRsvpSubmitOptions, calendarRsvpSubmitOptionsSchema } from "./calendarRsvpSubmitOptionsSchema.js"

const calendarRsvpResponseSchema = a.union([
  a.looseObject({
    kind: a.string(),
    start: a.number(),
    end: a.number(),
    attendee: a.looseObject({ email: a.string() }),
    attendees: a.array(a.unknown()),
  }),
  a.looseObject({ recorded: a.string() }),
])

/**
 * `POST /api/rsvp` — answer an event invitation over HTTP (`RsvpRequest`,
 * `crates/scheduling/src/api/rsvp.rs`; handled by `http_rsvp_handle`,
 * `crates/groupware/src/calendar/itip.rs`). A bare token returns the invitation; `partstat`
 * records the reply. Since Stalwart v1.3.0 the path is `/api/rsvp` (it was `/api/calendar/rsvp`)
 * and the reply is untagged: an invitation or `{recorded}`. Failures are HTTP errors with an
 * `error` field (`invalidLink`, `expired`, `notAvailable`, `invalid`, …). Anonymous, rate-limited.
 */
export async function calendarRsvpSubmit(options: CalendarRsvpSubmitOptions): PromiseResult<CalendarRsvpResponse> {
  const op = "calendarRsvpSubmit"
  const parsed = a.safeParse(calendarRsvpSubmitOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const raw = await jmapHttpRequest({
    config: parsed.output.config,
    method: "POST",
    path: "/api/rsvp",
    body: {
      kind: "json",
      value: {
        token: parsed.output.token,
        ...(parsed.output.partstat === undefined ? {} : { partstat: parsed.output.partstat }),
        ...(parsed.output.comment === undefined ? {} : { comment: parsed.output.comment }),
        ...(parsed.output.lang === undefined ? {} : { lang: parsed.output.lang }),
      },
    },
    responseType: "json",
    auth: false,
  })
  if (!raw.success) return raw
  const typed = a.safeParse(calendarRsvpResponseSchema, raw.data)
  if (!typed.success) {
    return createResultError(op, `Unexpected RSVP response shape: ${a.summarize(typed.issues)}`)
  }
  return createResult(typed.output as CalendarRsvpResponse)
}
