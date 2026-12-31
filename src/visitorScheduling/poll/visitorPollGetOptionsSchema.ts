import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorSchedulingBearerSchema } from "../visitorSchedulingBearerSchema.js"
import { visitorPollPathSchema, visitorPollTokenSchema } from "./visitorPollSchemas.js"

export const visitorPollGetOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  path: visitorPollPathSchema,
  token: a.optional(visitorPollTokenSchema),
  lang: a.optional(a.string()),
  bearer: visitorSchedulingBearerSchema,
})

export type VisitorPollGetOptions = a.InferInput<typeof visitorPollGetOptionsSchema>
