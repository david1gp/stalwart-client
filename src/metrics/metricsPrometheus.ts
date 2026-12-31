import * as a from "valibot"
import { createResult, createResultError, type PromiseResult } from "#result"
import { jmapHttpRequest } from "../jmap/jmapHttpRequest.js"
import { type MetricsPrometheusOptions, metricsPrometheusOptionsSchema } from "./metricsPrometheusOptionsSchema.js"

export async function metricsPrometheus(options: MetricsPrometheusOptions): PromiseResult<{ body: string }> {
  const op = "metricsPrometheus"
  const parsed = a.safeParse(metricsPrometheusOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const raw = await jmapHttpRequest({
    config: parsed.output.config,
    method: "GET",
    path: "/metrics/prometheus",
    responseType: "text",
  })
  if (!raw.success) return raw
  return createResult({ body: raw.data })
}
