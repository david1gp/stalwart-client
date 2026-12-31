import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorSchedulingBearerSchema } from "../visitorSchedulingBearerSchema.js"
import { visitorSchedulingPowSolutionSchema } from "../visitorSchedulingPowSolutionSchema.js"
import { visitorBookingTokenSchema } from "./visitorBookingSchemas.js"

export const visitorBookingRescheduleOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  token: visitorBookingTokenSchema,
  hold: a.pipe(a.string(), a.minLength(1)),
  reason: a.optional(a.string()),
  pow: visitorSchedulingPowSolutionSchema,
  bearer: visitorSchedulingBearerSchema,
})

export type VisitorBookingRescheduleOptions = a.InferInput<typeof visitorBookingRescheduleOptionsSchema>
