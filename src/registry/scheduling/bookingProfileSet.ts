import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapSetResponse } from "../../jmap/jmapSetResponse.js"
import type { RegistryCreated } from "../RegistryCreated.js"
import { registrySet } from "../registrySet.js"
import { type BookingProfileSetOptions, bookingProfileSetOptionsSchema } from "./bookingProfileSetOptionsSchema.js"

/**
 * `x:BookingProfile/set` — patch the singleton. Requires `sysBookingProfileUpdate`.
 * Any `notUpdated` entry becomes a ResultErr carrying the full SetResponse in `errorData`.
 */
export async function bookingProfileSet(
  options: BookingProfileSetOptions,
): PromiseResult<JmapSetResponse<RegistryCreated>> {
  const op = "bookingProfileSet"
  const parsed = a.safeParse(bookingProfileSetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const response = await registrySet({
    config: parsed.output.config,
    objectType: "BookingProfile",
    update: { singleton: parsed.output.patch },
    ...(parsed.output.accountId !== undefined ? { accountId: parsed.output.accountId } : {}),
  })
  if (!response.success) return createResultError(op, response.errorMessage, response.errorData)
  return response
}
