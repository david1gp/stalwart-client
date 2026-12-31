import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const liveDeliveryTokenOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
})

export type LiveDeliveryTokenOptions = a.InferInput<typeof liveDeliveryTokenOptionsSchema>
