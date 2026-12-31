import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const metricsPrometheusOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
})

export type MetricsPrometheusOptions = a.InferInput<typeof metricsPrometheusOptionsSchema>
