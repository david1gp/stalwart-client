import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const calendarRsvpSubmitOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  token: a.pipe(a.string(), a.minLength(1)),
  partstat: a.optional(a.string()),
  comment: a.optional(a.string()),
  lang: a.optional(a.string()),
})

export type CalendarRsvpSubmitOptions = a.InferInput<typeof calendarRsvpSubmitOptionsSchema>
