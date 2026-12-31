import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorSchedulingBearerSchema } from "../visitorSchedulingBearerSchema.js"
import { visitorBookingTokenSchema } from "./visitorBookingSchemas.js"

export const visitorBookingVerifyOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  token: visitorBookingTokenSchema,
  code: a.optional(a.string()),
  lang: a.optional(a.string()),
  peek: a.optional(a.boolean()),
  bearer: visitorSchedulingBearerSchema,
})

export type VisitorBookingVerifyOptions = a.InferInput<typeof visitorBookingVerifyOptionsSchema>
