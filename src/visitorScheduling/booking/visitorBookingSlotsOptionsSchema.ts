import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorSchedulingBearerSchema } from "../visitorSchedulingBearerSchema.js"
import {
  visitorBookingDurationSchema,
  visitorBookingResourceSchema,
  visitorBookingSecondsSchema,
  visitorBookingTokenSchema,
} from "./visitorBookingSchemas.js"

/**
 * Options for `visitorBookingSlots`. Address the page by `path`, or by `link` (private invitation), or by
 * `manage` (token of an existing booking, to reschedule it). `from`/`to` are Unix seconds, `duration` is seconds.
 */
export const visitorBookingSlotsOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  path: a.optional(a.string()),
  link: a.optional(a.string()),
  manage: a.optional(visitorBookingTokenSchema),
  from: visitorBookingSecondsSchema,
  to: visitorBookingSecondsSchema,
  duration: visitorBookingDurationSchema,
  resource: visitorBookingResourceSchema,
  bearer: visitorSchedulingBearerSchema,
})

export type VisitorBookingSlotsOptions = a.InferInput<typeof visitorBookingSlotsOptionsSchema>
