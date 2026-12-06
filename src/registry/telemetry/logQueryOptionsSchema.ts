import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"

export const logQueryOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  filter: a.optional(
    a.object({
      text: a.optional(a.pipe(a.string(), a.minLength(1))),
      level: a.optional(a.picklist(["trace", "debug", "info", "warn", "error"])),
      /** Exact event id or event family (e.g. "smtp"). */
      event: a.optional(a.pipe(a.string(), a.minLength(1))),
      timestamp: a.optional(a.pipe(a.string(), a.isoTimestamp())),
      timestampIsGreaterThan: a.optional(a.pipe(a.string(), a.isoTimestamp())),
      timestampIsGreaterThanOrEqual: a.optional(a.pipe(a.string(), a.isoTimestamp())),
      timestampIsLessThan: a.optional(a.pipe(a.string(), a.isoTimestamp())),
      timestampIsLessThanOrEqual: a.optional(a.pipe(a.string(), a.isoTimestamp())),
    }),
  ),
  sort: a.optional(a.array(a.object({ property: a.string(), isAscending: a.optional(a.boolean()) }))),
  anchor: a.optional(a.string()),
  anchorOffset: a.optional(a.pipe(a.number(), a.integer())),
  limit: a.optional(a.pipe(a.number(), a.integer(), a.minValue(0))),
  calculateTotal: a.optional(a.boolean()),
  accountId: a.optional(a.string()),
})

export type LogQueryOptions = a.InferInput<typeof logQueryOptionsSchema>
