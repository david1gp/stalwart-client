import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const passkeyRegistrationOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  accountId: a.optional(a.string()),
  currentSecret: a.optional(a.pipe(a.string(), a.minLength(1))),
  otpCode: a.optional(a.pipe(a.string(), a.minLength(1))),
})

export type PasskeyRegistrationOptionsOptions = a.InferInput<typeof passkeyRegistrationOptionsSchema>
