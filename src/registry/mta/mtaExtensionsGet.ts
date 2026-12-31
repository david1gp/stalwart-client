import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryObjectMap } from "../generated/RegistryObjectMap.js"
import { registryGet } from "../registryGet.js"
import { type MtaExtensionsGetOptions, mtaExtensionsGetOptionsSchema } from "./mtaExtensionsGetOptionsSchema.js"

export async function mtaExtensionsGet(
  options: MtaExtensionsGetOptions,
): PromiseResult<JmapGetResponse<RegistryObjectMap["MtaExtensions"]>> {
  const op = "mtaExtensionsGet"
  const parsed = a.safeParse(mtaExtensionsGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registryGet({ ...parsed.output, objectType: "MtaExtensions" })
}
