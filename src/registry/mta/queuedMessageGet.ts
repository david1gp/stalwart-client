import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryObjectMap } from "../generated/RegistryObjectMap.js"
import { registryGet } from "../registryGet.js"
import { type QueuedMessageGetOptions, queuedMessageGetOptionsSchema } from "./queuedMessageGetOptionsSchema.js"

export async function queuedMessageGet(
  options: QueuedMessageGetOptions,
): PromiseResult<JmapGetResponse<RegistryObjectMap["QueuedMessage"]>> {
  const op = "queuedMessageGet"
  const parsed = a.safeParse(queuedMessageGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registryGet({ ...parsed.output, objectType: "QueuedMessage" })
}
