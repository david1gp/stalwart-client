import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorSchedulingPowSolutionSchema } from "../visitorSchedulingPowSolutionSchema.js"
import { visitorPollTokenSchema } from "./visitorPollSchemas.js"

/**
 * Options for `visitorPollResend` (`ResendRequest`). `token` is the verify token of a response still awaiting its
 * code. `pow` solves the `vote` challenge when issued. Anonymous.
 */
export const visitorPollResendOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  token: visitorPollTokenSchema,
  pow: visitorSchedulingPowSolutionSchema,
})

export type VisitorPollResendOptions = a.InferInput<typeof visitorPollResendOptionsSchema>
