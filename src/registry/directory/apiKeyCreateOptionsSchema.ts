import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"

export const apiKeyCreateOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  accountId: a.optional(a.string()),
  description: a.optional(a.string()),
  expiresAt: a.optional(a.nullable(a.string())),
  allowedIps: a.optional(a.record(a.string(), a.boolean())),
  permissions: a.optional(a.record(a.string(), a.unknown())),
})

export type ApiKeyCreateOptions = a.InferInput<typeof apiKeyCreateOptionsSchema>
