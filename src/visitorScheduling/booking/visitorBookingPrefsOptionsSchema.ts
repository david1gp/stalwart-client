import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorSchedulingBearerSchema } from "../visitorSchedulingBearerSchema.js"
import { visitorBookingTokenSchema } from "./visitorBookingSchemas.js"

/**
 * Options for `visitorBookingPrefs` (`PrefsRequest`). Set `emailReminders` to opt in or out of reminder emails,
 * and `optOut` to opt out of the booking's messages. Omitted fields keep their stored value.
 *
 * `optOut` restrictions (`crates/scheduling/src/booking/change.rs`, `prefs_response`):
 * - `optOut: true` is refused with `forbidden` (403) unless the booking is verified. The manage reply's
 *   `actions.optOut` is `true` only then, so check it first.
 * - It is one-way: `optOut: false` changes nothing, and there is no call to opt back in.
 * - It is not per booking: it adds the booker's email to the server-wide public opt-out list (`PublicOptOut`,
 *   `bookings`), so that address gets no booking messages from any page on the server.
 * - It needs only the manage `token`; no `bearer` is used.
 */
export const visitorBookingPrefsOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  token: visitorBookingTokenSchema,
  emailReminders: a.optional(a.boolean()),
  optOut: a.optional(a.boolean()),
  bearer: visitorSchedulingBearerSchema,
})

export type VisitorBookingPrefsOptions = a.InferInput<typeof visitorBookingPrefsOptionsSchema>
