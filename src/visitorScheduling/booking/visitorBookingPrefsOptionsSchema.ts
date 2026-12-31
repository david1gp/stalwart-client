import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorSchedulingBearerSchema } from "../visitorSchedulingBearerSchema.js"
import { visitorBookingTokenSchema } from "./visitorBookingSchemas.js"

export const visitorBookingPrefsOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  token: visitorBookingTokenSchema,
  emailReminders: a.optional(a.boolean()),
  optOut: a.optional(a.boolean()),
  bearer: visitorSchedulingBearerSchema,
})

export type VisitorBookingPrefsOptions = a.InferInput<typeof visitorBookingPrefsOptionsSchema>
