import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryBooking } from "../generated/RegistryBooking.js"
import { registryGet } from "../registryGet.js"
import { type BookingGetOptions, bookingGetOptionsSchema } from "./bookingGetOptionsSchema.js"

export async function bookingGet(
  options: BookingGetOptions,
): PromiseResult<JmapGetResponse<RegistryBooking & { id: string }>> {
  const op = "bookingGet"
  const parsed = a.safeParse(bookingGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryGet({ config, objectType: "Booking", ...args })
}
