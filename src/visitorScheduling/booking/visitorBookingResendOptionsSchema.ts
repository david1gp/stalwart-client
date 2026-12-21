import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorSchedulingBearerSchema } from "../visitorSchedulingBearerSchema.js"
import { visitorSchedulingPowSolutionSchema } from "../visitorSchedulingPowSolutionSchema.js"
import { visitorBookingTokenSchema } from "./visitorBookingSchemas.js"

/**
 * Options for `visitorBookingResend` (`ResendRequest`). `token` is the **verify** token only: the `verify` step of
 * the `visitorBookingBook` reply (`VerifyCode` for `mode` `code`, `VerifyResend` for `mode` `link`). A manage token is
 * not accepted: the server answers `notAvailable` (404).
 *
 * `check: true` returns the current booking `status` (only that; it sends no code). It is answered before the PoW
 * guard, so `pow` is needed only for a real resend (`action` `resend`) when the server issues a challenge.
 * An expired verify token is `notAvailable` too.
 */
export const visitorBookingResendOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  token: visitorBookingTokenSchema,
  pow: visitorSchedulingPowSolutionSchema,
  check: a.optional(a.boolean()),
  bearer: visitorSchedulingBearerSchema,
})

export type VisitorBookingResendOptions = a.InferInput<typeof visitorBookingResendOptionsSchema>
