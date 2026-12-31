import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryObjectMap } from "../generated/RegistryObjectMap.js"
import { registryGet } from "../registryGet.js"
import {
  type MtaOutboundStrategyGetOptions,
  mtaOutboundStrategyGetOptionsSchema,
} from "./mtaOutboundStrategyGetOptionsSchema.js"

export async function mtaOutboundStrategyGet(
  options: MtaOutboundStrategyGetOptions,
): PromiseResult<JmapGetResponse<RegistryObjectMap["MtaOutboundStrategy"]>> {
  const op = "mtaOutboundStrategyGet"
  const parsed = a.safeParse(mtaOutboundStrategyGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registryGet({ ...parsed.output, objectType: "MtaOutboundStrategy" })
}
