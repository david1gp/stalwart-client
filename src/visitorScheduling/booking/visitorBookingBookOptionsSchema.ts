import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorSchedulingBearerSchema } from "../visitorSchedulingBearerSchema.js"
import { visitorSchedulingPowSolutionSchema } from "../visitorSchedulingPowSolutionSchema.js"
import { visitorBookingTokenSchema } from "./visitorBookingSchemas.js"

/**
 * Options for `visitorBookingBook` (`BookRequest`). `hold` is a booking hold from `visitorBookingHold` made with
 * `path` or `link`. A reschedule hold (made with `manage`) is refused with `notAvailable`: use
 * `visitorBookingReschedule` for it. `pow` solves the `book` challenge.
 * `answers` uses the form question `key`s; `location.key` picks one of the page's `locations`, `location.value`
 * supplies the custom value when it needs one. `consent` and `emailReminders` follow the page's form.
 */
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
