import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorSchedulingBearerSchema } from "../visitorSchedulingBearerSchema.js"
import { visitorBookingTokenSchema } from "./visitorBookingSchemas.js"

/**
 * Options for `visitorBookingCancel` (`CancelRequest`). `reason` must be one of the `BookingCancelReason` values
 * (`notNeeded`, `other`, `scheduleConflict`, `wentElsewhere`); the page's `cancelReason` mode decides whether it is
 * required. `message` is an optional note to the host.
 */
export const visitorBookingCancelOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  token: visitorBookingTokenSchema,
  reason: a.optional(a.picklist(["notNeeded", "other", "scheduleConflict", "wentElsewhere"])),
  message: a.optional(a.string()),
  bearer: visitorSchedulingBearerSchema,
})

export type VisitorBookingCancelOptions = a.InferInput<typeof visitorBookingCancelOptionsSchema>
