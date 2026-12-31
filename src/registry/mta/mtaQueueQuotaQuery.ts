import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapQueryResponse } from "../../jmap/jmapQueryResponse.js"
import { registryQuery } from "../registryQuery.js"
import { type MtaQueueQuotaQueryOptions, mtaQueueQuotaQueryOptionsSchema } from "./mtaQueueQuotaQueryOptionsSchema.js"

export async function mtaQueueQuotaQuery(options: MtaQueueQuotaQueryOptions): PromiseResult<JmapQueryResponse> {
  const op = "mtaQueueQuotaQuery"
  const parsed = a.safeParse(mtaQueueQuotaQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registryQuery({ ...parsed.output, objectType: "MtaQueueQuota" })
}
