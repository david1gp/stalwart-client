import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"

export const allowedIpAddOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  address: a.pipe(a.string(), a.minLength(1)),
  expiresAt: a.optional(a.string()),
  reason: a.optional(a.string()),
  accountId: a.optional(a.string()),
})

export type AllowedIpAddOptions = a.InferInput<typeof allowedIpAddOptionsSchema>
