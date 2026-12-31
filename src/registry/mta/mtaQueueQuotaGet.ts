import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryObjectMap } from "../generated/RegistryObjectMap.js"
import { registryGet } from "../registryGet.js"
import { type MtaQueueQuotaGetOptions, mtaQueueQuotaGetOptionsSchema } from "./mtaQueueQuotaGetOptionsSchema.js"

export async function mtaQueueQuotaGet(
  options: MtaQueueQuotaGetOptions,
): PromiseResult<JmapGetResponse<RegistryObjectMap["MtaQueueQuota"]>> {
  const op = "mtaQueueQuotaGet"
  const parsed = a.safeParse(mtaQueueQuotaGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registryGet({ ...parsed.output, objectType: "MtaQueueQuota" })
}
