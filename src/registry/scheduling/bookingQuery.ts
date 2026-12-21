import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapQueryResponse } from "../../jmap/jmapQueryResponse.js"
import { registryQuery } from "../registryQuery.js"
import { type BookingQueryOptions, bookingQueryOptionsSchema } from "./bookingQueryOptionsSchema.js"

/**
 * `x:Booking/query` — list ids. Standard registry filters (property equality and `Is*` comparisons).
 * Requires `sysBookingQuery`.
 */
export async function bookingQuery(options: BookingQueryOptions): PromiseResult<JmapQueryResponse> {
  const op = "bookingQuery"
  const parsed = a.safeParse(bookingQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryQuery({ config, objectType: "Booking", ...args })
}
