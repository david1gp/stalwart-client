import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapSetResponse } from "../../jmap/jmapSetResponse.js"
import type { RegistryCreated } from "../RegistryCreated.js"
import { registrySet } from "../registrySet.js"
import { type BookingSetOptions, bookingSetOptionsSchema } from "./bookingSetOptionsSchema.js"

export async function bookingSet(options: BookingSetOptions): PromiseResult<JmapSetResponse<RegistryCreated>> {
  const op = "bookingSet"
  const parsed = a.safeParse(bookingSetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  const response = await registrySet({ config, objectType: "Booking", ...args })
  if (!response.success) return createResultError(op, response.errorMessage, response.errorData)
  return response
}
