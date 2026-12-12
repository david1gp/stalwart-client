import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapSetResponse } from "../../jmap/jmapSetResponse.js"
import type { RegistryCreated } from "../RegistryCreated.js"
import { registrySet } from "../registrySet.js"
import { brandingSetOptionsSchema, type BrandingSetOptions } from "./brandingSetOptionsSchema.js"

/**
 * `x:Branding/set` — patch the server-wide branding singleton. Requires `sysBrandingUpdate`.
 * Any `notUpdated` entry becomes a ResultErr via `jmapSetErrorCheck`.
 */
export async function brandingSet(options: BrandingSetOptions): PromiseResult<JmapSetResponse<RegistryCreated>> {
  const op = "brandingSet"
  const parsed = a.safeParse(brandingSetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const response = await registrySet({
    config: parsed.output.config,
    objectType: "Branding",
    update: { singleton: parsed.output.patch },
    ...(parsed.output.accountId !== undefined ? { accountId: parsed.output.accountId } : {}),
  })
  if (!response.success) return createResultError(op, response.errorMessage, response.errorData)
  return response
}
