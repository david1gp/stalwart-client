import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorSchedulingPowSolutionSchema } from "../visitorSchedulingPowSolutionSchema.js"
import { visitorPollPathSchema } from "./visitorPollSchemas.js"

/**
 * Options for `visitorPollRecover` (`RecoverRequest`). Ask for the edit link to be mailed to `email` for the poll at
 * `path`. The reply is empty whether or not a response matched. `pow` solves the `recover` challenge when issued.
 */
export const visitorPollRecoverOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  path: visitorPollPathSchema,
  email: a.pipe(a.string(), a.minLength(1)),
  pow: visitorSchedulingPowSolutionSchema,
})

export type VisitorPollRecoverOptions = a.InferInput<typeof visitorPollRecoverOptionsSchema>
