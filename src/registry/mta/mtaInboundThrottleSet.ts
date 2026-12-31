import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapSetResponse } from "../../jmap/jmapSetResponse.js"
import type { RegistryCreated } from "../RegistryCreated.js"
import { registrySet } from "../registrySet.js"
import {
  type MtaInboundThrottleSetOptions,
  mtaInboundThrottleSetOptionsSchema,
} from "./mtaInboundThrottleSetOptionsSchema.js"

export async function mtaInboundThrottleSet(
  options: MtaInboundThrottleSetOptions,
): PromiseResult<JmapSetResponse<RegistryCreated>> {
  const op = "mtaInboundThrottleSet"
  const parsed = a.safeParse(mtaInboundThrottleSetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registrySet({ ...parsed.output, objectType: "MtaInboundThrottle" })
}
