import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryDataRetention } from "../generated/RegistryDataRetention.js"
import { registryGet } from "../registryGet.js"
import { type DataRetentionGetOptions, dataRetentionGetOptionsSchema } from "./dataRetentionGetOptionsSchema.js"

export async function dataRetentionGet(
  options: DataRetentionGetOptions,
): PromiseResult<JmapGetResponse<RegistryDataRetention>> {
  const op = "dataRetentionGet"
  const parsed = a.safeParse(dataRetentionGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryGet({ config, objectType: "DataRetention", ...args })
}
