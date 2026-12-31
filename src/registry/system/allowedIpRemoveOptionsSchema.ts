import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"

export const allowedIpRemoveOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  id: a.pipe(a.string(), a.minLength(1)),
  accountId: a.optional(a.string()),
})

export type AllowedIpRemoveOptions = a.InferInput<typeof allowedIpRemoveOptionsSchema>
