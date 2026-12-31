import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorSchedulingBearerSchema } from "../visitorSchedulingBearerSchema.js"
import { visitorBookingTokenSchema } from "./visitorBookingSchemas.js"

export const visitorBookingManageOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  token: visitorBookingTokenSchema,
  lang: a.optional(a.string()),
  bearer: visitorSchedulingBearerSchema,
})

export type VisitorBookingManageOptions = a.InferInput<typeof visitorBookingManageOptionsSchema>
