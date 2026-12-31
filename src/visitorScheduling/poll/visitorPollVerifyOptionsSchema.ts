import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorPollTokenSchema } from "./visitorPollSchemas.js"

export const visitorPollVerifyOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  token: visitorPollTokenSchema,
  code: a.optional(a.string()),
})

export type VisitorPollVerifyOptions = a.InferInput<typeof visitorPollVerifyOptionsSchema>
