import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const oauthDeviceLoginOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  clientId: a.pipe(a.string(), a.minLength(1)),
  accountName: a.pipe(a.string(), a.minLength(1)),
  accountSecret: a.pipe(a.string(), a.minLength(1)),
  scope: a.optional(a.string()),
  nonce: a.optional(a.string()),
  consent: a.optional(a.boolean()),
  pollIntervalMs: a.optional(a.pipe(a.number(), a.integer(), a.minValue(1))),
  maxAttempts: a.optional(a.pipe(a.number(), a.integer(), a.minValue(1))),
})

export type OauthDeviceLoginOptions = a.InferInput<typeof oauthDeviceLoginOptionsSchema>
