import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapSetResponse } from "../../jmap/jmapSetResponse.js"
import type { RegistryCreated } from "../RegistryCreated.js"
import { registrySet } from "../registrySet.js"
import { type OauthGrantSetOptions, oauthGrantSetOptionsSchema } from "./oauthGrantSetOptionsSchema.js"

export async function oauthGrantSet(options: OauthGrantSetOptions): PromiseResult<JmapSetResponse<RegistryCreated>> {
  const op = "oauthGrantSet"
  const parsed = a.safeParse(oauthGrantSetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...rest } = parsed.output
  return registrySet({ config, objectType: "OAuthGrant" as const, ...rest })
}
