import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const liveMetricsOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  token: a.optional(a.string()),
  maxEvents: a.optional(a.pipe(a.number(), a.integer(), a.minValue(1))),
})

export type LiveMetricsOptions = a.InferInput<typeof liveMetricsOptionsSchema>
