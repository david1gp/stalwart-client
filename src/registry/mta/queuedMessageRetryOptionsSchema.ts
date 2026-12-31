import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"

export const queuedMessageRetryOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  id: a.string(),
  nextRetry: a.optional(a.string()),
})

export type QueuedMessageRetryOptions = a.InferInput<typeof queuedMessageRetryOptionsSchema>
