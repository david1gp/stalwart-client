import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapQueryResponse } from "../../jmap/jmapQueryResponse.js"
import { registryQuery } from "../registryQuery.js"
import { type BookingSlotQueryOptions, bookingSlotQueryOptionsSchema } from "./bookingSlotQueryOptionsSchema.js"

export async function bookingSlotQuery(options: BookingSlotQueryOptions): PromiseResult<JmapQueryResponse> {
  const op = "bookingSlotQuery"
  const parsed = a.safeParse(bookingSlotQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryQuery({ config, objectType: "BookingSlot", ...args })
}
