import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapSetResponse } from "../../jmap/jmapSetResponse.js"
import type { RegistryCreated } from "../RegistryCreated.js"
import { registrySet } from "../registrySet.js"
import { type BookingPageSetOptions, bookingPageSetOptionsSchema } from "./bookingPageSetOptionsSchema.js"

export async function bookingPageSet(options: BookingPageSetOptions): PromiseResult<JmapSetResponse<RegistryCreated>> {
  const op = "bookingPageSet"
  const parsed = a.safeParse(bookingPageSetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  const response = await registrySet({ config, objectType: "BookingPage", ...args })
  if (!response.success) return createResultError(op, response.errorMessage, response.errorData)
  return response
}
