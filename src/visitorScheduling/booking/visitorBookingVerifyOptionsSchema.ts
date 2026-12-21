import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorSchedulingBearerSchema } from "../visitorSchedulingBearerSchema.js"
import { visitorBookingTokenSchema } from "./visitorBookingSchemas.js"

/**
 * Options for `visitorBookingVerify` (`VerifyRequest`). `token` is the verify token from the `verify` step of `book`.
 * Send `code` for code verification; omit it for a link. `peek: true` checks the token without confirming.
 */
export const visitorBookingVerifyOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  token: visitorBookingTokenSchema,
  code: a.optional(a.string()),
  lang: a.optional(a.string()),
  peek: a.optional(a.boolean()),
  bearer: visitorSchedulingBearerSchema,
})

export type VisitorBookingVerifyOptions = a.InferInput<typeof visitorBookingVerifyOptionsSchema>
