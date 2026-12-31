import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const calendarRsvpPageOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
})

export type CalendarRsvpPageOptions = a.InferInput<typeof calendarRsvpPageOptionsSchema>
