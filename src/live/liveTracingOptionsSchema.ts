import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const liveTracingOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  token: a.optional(a.string()),
  maxEvents: a.optional(a.pipe(a.number(), a.integer(), a.minValue(1))),
})

export type LiveTracingOptions = a.InferInput<typeof liveTracingOptionsSchema>
