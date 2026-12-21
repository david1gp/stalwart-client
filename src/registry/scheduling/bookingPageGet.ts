import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryBookingPage } from "../generated/RegistryBookingPage.js"
import { registryGet } from "../registryGet.js"
import { type BookingPageGetOptions, bookingPageGetOptionsSchema } from "./bookingPageGetOptionsSchema.js"

/**
 * `x:BookingPage/get` — fetch by id (or all). A bookable meeting type: what visitors can book, when, where, with whom and under which rules.
 * Requires `sysBookingPageGet`.
 */
export async function bookingPageGet(
  options: BookingPageGetOptions,
): PromiseResult<JmapGetResponse<RegistryBookingPage & { id: string }>> {
  const op = "bookingPageGet"
  const parsed = a.safeParse(bookingPageGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryGet({ config, objectType: "BookingPage", ...args })
}
