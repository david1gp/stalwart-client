import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapSetResponse } from "../../jmap/jmapSetResponse.js"
import type { RegistryCreated } from "../RegistryCreated.js"
import { registrySet } from "../registrySet.js"
import { type AlertSetOptions, alertSetOptionsSchema } from "./alertSetOptionsSchema.js"

export async function alertSet(options: AlertSetOptions): PromiseResult<JmapSetResponse<RegistryCreated>> {
  const op = "alertSet"
  const parsed = a.safeParse(alertSetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  const response = await registrySet({ config, objectType: "Alert", ...args })
  if (!response.success) return createResultError(op, response.errorMessage, response.errorData)
  return response
}
