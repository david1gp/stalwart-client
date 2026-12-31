import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapSetResponse } from "../../jmap/jmapSetResponse.js"
import type { RegistryCreated } from "../RegistryCreated.js"
import { registrySet } from "../registrySet.js"
import { type PublicOptOutSetOptions, publicOptOutSetOptionsSchema } from "./publicOptOutSetOptionsSchema.js"

export async function publicOptOutSet(
  options: PublicOptOutSetOptions,
): PromiseResult<JmapSetResponse<RegistryCreated>> {
  const op = "publicOptOutSet"
  const parsed = a.safeParse(publicOptOutSetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  const response = await registrySet({ config, objectType: "PublicOptOut", ...args })
  if (!response.success) return createResultError(op, response.errorMessage, response.errorData)
  return response
}
