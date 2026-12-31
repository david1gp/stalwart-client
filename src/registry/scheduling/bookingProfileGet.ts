import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryBookingProfile } from "../generated/RegistryBookingProfile.js"
import { registryGet } from "../registryGet.js"
import { type BookingProfileGetOptions, bookingProfileGetOptionsSchema } from "./bookingProfileGetOptionsSchema.js"

export async function bookingProfileGet(
  options: BookingProfileGetOptions,
): PromiseResult<JmapGetResponse<RegistryBookingProfile & { id: string }>> {
  const op = "bookingProfileGet"
  const parsed = a.safeParse(bookingProfileGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryGet({ config, objectType: "BookingProfile", ...args })
}
