import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorSchedulingBearerSchema } from "../visitorSchedulingBearerSchema.js"
import { visitorSchedulingPowSolutionSchema } from "../visitorSchedulingPowSolutionSchema.js"
import {
  visitorBookingDurationSchema,
  visitorBookingResourceSchema,
  visitorBookingSecondsSchema,
  visitorBookingTokenSchema,
} from "./visitorBookingSchemas.js"

export const visitorBookingHoldOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  path: a.optional(a.string()),
  link: a.optional(a.string()),
  manage: a.optional(visitorBookingTokenSchema),
  start: visitorBookingSecondsSchema,
  duration: visitorBookingDurationSchema,
  resource: visitorBookingResourceSchema,
  pow: visitorSchedulingPowSolutionSchema,
  previous: a.optional(a.string()),
  replaces: a.optional(a.string()),
  bearer: visitorSchedulingBearerSchema,
})

export type VisitorBookingHoldOptions = a.InferInput<typeof visitorBookingHoldOptionsSchema>
