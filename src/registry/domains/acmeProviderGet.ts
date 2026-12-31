import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryObjectMap } from "../generated/RegistryObjectMap.js"
import { registryGet } from "../registryGet.js"
import { type AcmeProviderGetOptions, acmeProviderGetOptionsSchema } from "./acmeProviderGetOptionsSchema.js"

export async function acmeProviderGet(
  options: AcmeProviderGetOptions,
): PromiseResult<JmapGetResponse<RegistryObjectMap["AcmeProvider"]>> {
  const op = "acmeProviderGet"
  const parsed = a.safeParse(acmeProviderGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registryGet({ ...parsed.output, objectType: "AcmeProvider" })
}
