import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorSchedulingBearerSchema } from "../visitorSchedulingBearerSchema.js"
import {
  visitorBookingDurationSchema,
  visitorBookingResourceSchema,
  visitorBookingSecondsSchema,
  visitorBookingTokenSchema,
} from "./visitorBookingSchemas.js"

export const visitorBookingSlotsOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  path: a.optional(a.string()),
  link: a.optional(a.string()),
  manage: a.optional(visitorBookingTokenSchema),
  from: visitorBookingSecondsSchema,
  to: visitorBookingSecondsSchema,
  duration: visitorBookingDurationSchema,
  resource: visitorBookingResourceSchema,
  bearer: visitorSchedulingBearerSchema,
})

export type VisitorBookingSlotsOptions = a.InferInput<typeof visitorBookingSlotsOptionsSchema>
