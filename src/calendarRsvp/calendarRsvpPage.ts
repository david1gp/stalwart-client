import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import { jmapHttpRequest } from "../jmap/jmapHttpRequest.js"
import { type CalendarRsvpPageOptions, calendarRsvpPageOptionsSchema } from "./calendarRsvpPageOptionsSchema.js"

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
