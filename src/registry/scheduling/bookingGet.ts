import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryBooking } from "../generated/RegistryBooking.js"
import { registryGet } from "../registryGet.js"
import { type BookingGetOptions, bookingGetOptionsSchema } from "./bookingGetOptionsSchema.js"

/**
 * `x:Booking/get` — fetch by id (or all). A booking made on a booking page: an appointment or a group seat.
 * Requires `sysBookingGet`.
 */
export async function bookingGet(
  options: BookingGetOptions,
): PromiseResult<JmapGetResponse<RegistryBooking & { id: string }>> {
  const op = "bookingGet"
  const parsed = a.safeParse(bookingGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryGet({ config, objectType: "Booking", ...args })
}
