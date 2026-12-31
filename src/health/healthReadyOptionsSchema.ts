import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const healthReadyOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
})

export type HealthReadyOptions = a.InferInput<typeof healthReadyOptionsSchema>
