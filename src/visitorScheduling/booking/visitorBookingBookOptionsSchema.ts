import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorSchedulingBearerSchema } from "../visitorSchedulingBearerSchema.js"
import { visitorSchedulingPowSolutionSchema } from "../visitorSchedulingPowSolutionSchema.js"
import { visitorBookingTokenSchema } from "./visitorBookingSchemas.js"

export const visitorBookingBookOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  hold: a.pipe(a.string(), a.minLength(1)),
  name: a.optional(a.string()),
  email: a.optional(a.string()),
  phone: a.optional(a.string()),
  guests: a.optional(a.array(a.string())),
  answers: a.optional(
    a.array(
      a.object({
        key: a.string(),
        values: a.optional(a.array(a.string())),
      }),
    ),
  ),
  note: a.optional(a.string()),
  location: a.optional(
    a.object({
      key: a.string(),
      value: a.optional(a.string()),
    }),
  ),
  timeZone: a.optional(a.string()),
  locale: a.optional(a.string()),
  consent: a.optional(a.boolean()),
  emailReminders: a.optional(a.boolean()),
  pow: visitorSchedulingPowSolutionSchema,
  replaces: a.optional(visitorBookingTokenSchema),
  bearer: visitorSchedulingBearerSchema,
})

export type VisitorBookingBookOptions = a.InferInput<typeof visitorBookingBookOptionsSchema>
