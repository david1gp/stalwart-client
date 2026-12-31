import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryMetric } from "../generated/RegistryMetric.js"
import { registryGet } from "../registryGet.js"
import { type MetricGetOptions, metricGetOptionsSchema } from "./metricGetOptionsSchema.js"

export async function metricGet(options: MetricGetOptions): PromiseResult<JmapGetResponse<RegistryMetric>> {
  const op = "metricGet"
  const parsed = a.safeParse(metricGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryGet({ config, objectType: "Metric", ...args })
}
