import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryBookingSlot } from "../generated/RegistryBookingSlot.js"
import { registryGet } from "../registryGet.js"
import { type BookingSlotGetOptions, bookingSlotGetOptionsSchema } from "./bookingSlotGetOptionsSchema.js"

/**
 * `x:BookingSlot/get` — fetch by id (or all). A time a booking page offers for one meeting length, computed on every query and never stored. Query with pageId, duration and a start range no wider than the booking slot range setting, optionally leaving one booking of the page out of the calculation. The id carries the start, the length and the seats left when queried; get returns them without checking again.
 * Requires `sysBookingSlotGet`.
 */
export async function bookingSlotGet(
  options: BookingSlotGetOptions,
): PromiseResult<JmapGetResponse<RegistryBookingSlot & { id: string }>> {
  const op = "bookingSlotGet"
  const parsed = a.safeParse(bookingSlotGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryGet({ config, objectType: "BookingSlot", ...args })
}
