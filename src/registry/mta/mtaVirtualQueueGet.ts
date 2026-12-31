import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryObjectMap } from "../generated/RegistryObjectMap.js"
import { registryGet } from "../registryGet.js"
import { type MtaVirtualQueueGetOptions, mtaVirtualQueueGetOptionsSchema } from "./mtaVirtualQueueGetOptionsSchema.js"

export async function mtaVirtualQueueGet(
  options: MtaVirtualQueueGetOptions,
): PromiseResult<JmapGetResponse<RegistryObjectMap["MtaVirtualQueue"]>> {
  const op = "mtaVirtualQueueGet"
  const parsed = a.safeParse(mtaVirtualQueueGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registryGet({ ...parsed.output, objectType: "MtaVirtualQueue" })
}
