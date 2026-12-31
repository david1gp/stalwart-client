import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const calendarEventParseOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  accountId: a.optional(a.string()),
  blobIds: a.array(a.string()),
  properties: a.optional(a.array(a.string())),
})

export type CalendarEventParseOptions = a.InferInput<typeof calendarEventParseOptionsSchema>
