import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorSchedulingBearerSchema } from "../visitorSchedulingBearerSchema.js"
import { visitorSchedulingPowSolutionSchema } from "../visitorSchedulingPowSolutionSchema.js"
import { visitorBookingTokenSchema } from "./visitorBookingSchemas.js"

/**
 * Options for `visitorBookingReschedule` (`RescheduleRequest`). `token` is the manage token of the booking being moved.
 * `hold` must be a reschedule hold: call `visitorBookingHold` with the same `manage` token (not `path` or `link`).
 * `reason` is free text.
 *
 * `pow` solves the **`book`** challenge (`action: "book"`, page `path` in `visitorPowChallenge`), not `hold`. The
 * `hold` challenge was already solved for `visitorBookingHold`. Reschedule requires the manage token; a hold
 * issued from `path` or `link` is refused with `notAvailable`.
 */
export const visitorBookingRescheduleOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  token: visitorBookingTokenSchema,
  hold: a.pipe(a.string(), a.minLength(1)),
  reason: a.optional(a.string()),
  pow: visitorSchedulingPowSolutionSchema,
  bearer: visitorSchedulingBearerSchema,
})

export type VisitorBookingRescheduleOptions = a.InferInput<typeof visitorBookingRescheduleOptionsSchema>
