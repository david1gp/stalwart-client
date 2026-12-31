import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorSchedulingBearerSchema } from "../visitorSchedulingBearerSchema.js"
import { visitorSchedulingPowSolutionSchema } from "../visitorSchedulingPowSolutionSchema.js"
import { visitorBookingTokenSchema } from "./visitorBookingSchemas.js"

export const visitorBookingResendOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  token: visitorBookingTokenSchema,
  pow: visitorSchedulingPowSolutionSchema,
  check: a.optional(a.boolean()),
  bearer: visitorSchedulingBearerSchema,
})

export type VisitorBookingResendOptions = a.InferInput<typeof visitorBookingResendOptionsSchema>
