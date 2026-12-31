import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryBookingSlot } from "../generated/RegistryBookingSlot.js"
import { registryGet } from "../registryGet.js"
import { type BookingSlotGetOptions, bookingSlotGetOptionsSchema } from "./bookingSlotGetOptionsSchema.js"

export async function bookingSlotGet(
  options: BookingSlotGetOptions,
): PromiseResult<JmapGetResponse<RegistryBookingSlot & { id: string }>> {
  const op = "bookingSlotGet"
  const parsed = a.safeParse(bookingSlotGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryGet({ config, objectType: "BookingSlot", ...args })
}
