import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorPollTokenSchema } from "./visitorPollSchemas.js"

/**
 * Options for `visitorPollVerify` (`VerifyRequest`). `token` is the verify token from the vote reply's `verify`
 * step. `code` is the emailed code; omit it when the verification is by link. Anonymous; no proof-of-work.
 */
export const visitorPollVerifyOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  token: visitorPollTokenSchema,
  code: a.optional(a.string()),
})

export type VisitorPollVerifyOptions = a.InferInput<typeof visitorPollVerifyOptionsSchema>
