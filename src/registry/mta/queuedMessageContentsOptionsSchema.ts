import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"

export const queuedMessageContentsOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  id: a.string(),
  accountId: a.optional(a.string()),
})

export type QueuedMessageContentsOptions = a.InferInput<typeof queuedMessageContentsOptionsSchema>
