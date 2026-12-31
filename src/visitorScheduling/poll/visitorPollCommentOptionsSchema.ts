import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorSchedulingBearerSchema } from "../visitorSchedulingBearerSchema.js"
import { visitorSchedulingPowSolutionSchema } from "../visitorSchedulingPowSolutionSchema.js"
import { visitorPollPathSchema, visitorPollTokenSchema } from "./visitorPollSchemas.js"

export const visitorPollCommentOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  path: visitorPollPathSchema,
  token: a.optional(visitorPollTokenSchema),
  text: a.pipe(a.string(), a.minLength(1)),
  pow: visitorSchedulingPowSolutionSchema,
  bearer: visitorSchedulingBearerSchema,
})

export type VisitorPollCommentOptions = a.InferInput<typeof visitorPollCommentOptionsSchema>
