import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapQueryResponse } from "../../jmap/jmapQueryResponse.js"
import { registryQuery } from "../registryQuery.js"
import { type BookingPageQueryOptions, bookingPageQueryOptionsSchema } from "./bookingPageQueryOptionsSchema.js"

/**
 * `x:BookingPage/query` — list ids. Standard registry filters (property equality and `Is*` comparisons).
 * Requires `sysBookingPageQuery`.
 */
export async function bookingPageQuery(options: BookingPageQueryOptions): PromiseResult<JmapQueryResponse> {
  const op = "bookingPageQuery"
  const parsed = a.safeParse(bookingPageQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryQuery({ config, objectType: "BookingPage", ...args })
}
