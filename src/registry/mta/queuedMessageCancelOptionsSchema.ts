import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"

export const queuedMessageCancelOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  id: a.string(),
})

export type QueuedMessageCancelOptions = a.InferInput<typeof queuedMessageCancelOptionsSchema>
