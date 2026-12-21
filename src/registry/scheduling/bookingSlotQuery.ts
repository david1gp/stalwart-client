import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapQueryResponse } from "../../jmap/jmapQueryResponse.js"
import { registryQuery } from "../registryQuery.js"
import { type BookingSlotQueryOptions, bookingSlotQueryOptionsSchema } from "./bookingSlotQueryOptionsSchema.js"

/**
 * `x:BookingSlot/query` — list the times a booking page offers. Slots are computed per query, never
 * stored, and the server refuses the query unless the filter has `pageId`, `startIsGreaterThanOrEqual`,
 * `startIsLessThan` (a range no wider than the booking slot range setting) and `duration` in
 * milliseconds, a whole number of minutes (e.g. `1800000` for 30 minutes). Optional `excludeBookingId` leaves one booking out of the
 * calculation. The returned ids carry the start, length and seats left.
 * Requires `sysBookingSlotQuery`.
 */
export async function bookingSlotQuery(options: BookingSlotQueryOptions): PromiseResult<JmapQueryResponse> {
  const op = "bookingSlotQuery"
  const parsed = a.safeParse(bookingSlotQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryQuery({ config, objectType: "BookingSlot", ...args })
}
