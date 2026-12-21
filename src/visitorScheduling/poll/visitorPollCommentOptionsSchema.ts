import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorSchedulingBearerSchema } from "../visitorSchedulingBearerSchema.js"
import { visitorSchedulingPowSolutionSchema } from "../visitorSchedulingPowSolutionSchema.js"
import { visitorPollPathSchema, visitorPollTokenSchema } from "./visitorPollSchemas.js"

/**
 * Options for `visitorPollComment` (`CommentRequest`). Post `text` on the poll at `path`. `token` ties the comment to
 * the caller's response. `pow` solves the `comment` challenge when issued. `bearer` identifies a signed-in author.
 */
export const visitorPollCommentOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  path: visitorPollPathSchema,
  token: a.optional(visitorPollTokenSchema),
  text: a.pipe(a.string(), a.minLength(1)),
  pow: visitorSchedulingPowSolutionSchema,
  bearer: visitorSchedulingBearerSchema,
})

export type VisitorPollCommentOptions = a.InferInput<typeof visitorPollCommentOptionsSchema>
