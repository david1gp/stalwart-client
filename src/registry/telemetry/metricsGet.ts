import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryMetrics } from "../generated/RegistryMetrics.js"
import { registryGet } from "../registryGet.js"
import { type MetricsGetOptions, metricsGetOptionsSchema } from "./metricsGetOptionsSchema.js"

export async function metricsGet(options: MetricsGetOptions): PromiseResult<JmapGetResponse<RegistryMetrics>> {
  const op = "metricsGet"
  const parsed = a.safeParse(metricsGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryGet({ config, objectType: "Metrics", ...args })
}
