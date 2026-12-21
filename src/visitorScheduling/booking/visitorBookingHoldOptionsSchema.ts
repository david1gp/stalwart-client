import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorSchedulingBearerSchema } from "../visitorSchedulingBearerSchema.js"
import { visitorSchedulingPowSolutionSchema } from "../visitorSchedulingPowSolutionSchema.js"
import {
  visitorBookingDurationSchema,
  visitorBookingResourceSchema,
  visitorBookingSecondsSchema,
  visitorBookingTokenSchema,
} from "./visitorBookingSchemas.js"

/**
 * Options for `visitorBookingHold`: reserve a slot for a short time and receive the `hold` token for `book`
 * or `reschedule`. Exactly one origin applies, in this order: `manage` (a reschedule hold for the booking's page; the
 * server ignores `path` and `link`), else `link` (private invitation) or `path` (public page).
 *
 * - `manage`: required for a hold that goes to `visitorBookingReschedule`. Such a hold is refused by
 *   `visitorBookingBook` (`notAvailable`).
 * - `path` / `link`: for a hold that goes to `visitorBookingBook`. Never send `manage` for a booking hold.
 *
 * `previous` releases an earlier hold, `replaces` names the booking being replaced.
 * `pow` is the solved proof-of-work when the server requires one (action `hold`, also for a reschedule hold).
 */
export const visitorBookingHoldOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  path: a.optional(a.string()),
  link: a.optional(a.string()),
  manage: a.optional(visitorBookingTokenSchema),
  start: visitorBookingSecondsSchema,
  duration: visitorBookingDurationSchema,
  resource: visitorBookingResourceSchema,
  pow: visitorSchedulingPowSolutionSchema,
  previous: a.optional(a.string()),
  replaces: a.optional(a.string()),
  bearer: visitorSchedulingBearerSchema,
})

export type VisitorBookingHoldOptions = a.InferInput<typeof visitorBookingHoldOptionsSchema>
