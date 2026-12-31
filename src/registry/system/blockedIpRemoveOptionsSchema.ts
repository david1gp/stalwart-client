import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"

export const blockedIpRemoveOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  id: a.pipe(a.string(), a.minLength(1)),
  accountId: a.optional(a.string()),
})

export type BlockedIpRemoveOptions = a.InferInput<typeof blockedIpRemoveOptionsSchema>
