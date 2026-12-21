import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryBookingProfile } from "../generated/RegistryBookingProfile.js"
import { registryGet } from "../registryGet.js"
import { type BookingProfileGetOptions, bookingProfileGetOptionsSchema } from "./bookingProfileGetOptionsSchema.js"

/**
 * `x:BookingProfile/get` — read the singleton. Public booking profile of a user or group account: the landing page that lists its booking pages, plus the availability schedules its pages use. Every user and group account has exactly one profile; resource accounts have none. Until it is first saved, it reads as unpublished with no link name; creating the account's first booking page publishes it with a link name taken from the account address.
 * Requires `sysBookingProfileGet`.
 */
export async function bookingProfileGet(
  options: BookingProfileGetOptions,
): PromiseResult<JmapGetResponse<RegistryBookingProfile & { id: string }>> {
  const op = "bookingProfileGet"
  const parsed = a.safeParse(bookingProfileGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryGet({ config, objectType: "BookingProfile", ...args })
}
