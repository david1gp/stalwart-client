import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const healthLiveOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
})

export type HealthLiveOptions = a.InferInput<typeof healthLiveOptionsSchema>
