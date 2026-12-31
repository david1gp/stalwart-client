import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorSchedulingBearerSchema } from "../visitorSchedulingBearerSchema.js"

export const visitorBookingPageOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  path: a.string(),
  link: a.optional(a.string()),
  lang: a.optional(a.string()),
  bearer: visitorSchedulingBearerSchema,
})

export type VisitorBookingPageOptions = a.InferInput<typeof visitorBookingPageOptionsSchema>
