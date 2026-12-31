import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryObjectMap } from "../generated/RegistryObjectMap.js"
import { registryGet } from "../registryGet.js"
import {
  type MtaOutboundThrottleGetOptions,
  mtaOutboundThrottleGetOptionsSchema,
} from "./mtaOutboundThrottleGetOptionsSchema.js"

export async function mtaOutboundThrottleGet(
  options: MtaOutboundThrottleGetOptions,
): PromiseResult<JmapGetResponse<RegistryObjectMap["MtaOutboundThrottle"]>> {
  const op = "mtaOutboundThrottleGet"
  const parsed = a.safeParse(mtaOutboundThrottleGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registryGet({ ...parsed.output, objectType: "MtaOutboundThrottle" })
}
