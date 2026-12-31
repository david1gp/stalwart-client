import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorBookingSecondsSchema } from "./visitorBookingSchemas.js"

export const visitorBookingBusyOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  from: visitorBookingSecondsSchema,
  to: visitorBookingSecondsSchema,
  bearer: a.pipe(a.string(), a.minLength(1)),
})

export type VisitorBookingBusyOptions = a.InferInput<typeof visitorBookingBusyOptionsSchema>
