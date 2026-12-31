import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

const managementLoginPasskeyAssertionSchema = a.object({
  rawId: a.pipe(a.string(), a.minLength(1)),
  response: a.object({
    clientDataJSON: a.pipe(a.string(), a.minLength(1)),
    authenticatorData: a.pipe(a.string(), a.minLength(1)),
    signature: a.pipe(a.string(), a.minLength(1)),
    userHandle: a.optional(a.string()),
  }),
})

const managementLoginAuthCodeSchema = a.object({
  type: a.literal("authCode"),
  accountName: a.pipe(a.string(), a.minLength(1)),
  accountSecret: a.pipe(a.string(), a.minLength(1)),
  query: a.pipe(a.string(), a.minLength(1)),
  consent: a.optional(a.boolean()),
  mfaToken: a.optional(a.string()),
})

const managementLoginAuthDeviceSchema = a.object({
  type: a.literal("authDevice"),
  accountName: a.pipe(a.string(), a.minLength(1)),
  accountSecret: a.pipe(a.string(), a.minLength(1)),
  code: a.pipe(a.string(), a.minLength(1)),
  consent: a.optional(a.boolean()),
  mfaToken: a.optional(a.string()),
})

const managementLoginAuthConsentSchema = a.object({
  type: a.literal("authConsent"),
  token: a.pipe(a.string(), a.minLength(1)),
  query: a.pipe(a.string(), a.minLength(1)),
  consent: a.boolean(),
})

const managementLoginPasskeyOptionsSchema = a.object({
  type: a.literal("passkeyOptions"),
})

const managementLoginAuthCodePasskeySchema = a.object({
  type: a.literal("authCodePasskey"),
  credential: managementLoginPasskeyAssertionSchema,
  query: a.pipe(a.string(), a.minLength(1)),
  consent: a.optional(a.boolean()),
})

const managementLoginAuthDevicePasskeySchema = a.object({
  type: a.literal("authDevicePasskey"),
  credential: managementLoginPasskeyAssertionSchema,
  code: a.pipe(a.string(), a.minLength(1)),
  consent: a.optional(a.boolean()),
})

export const managementLoginOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  login: a.union([
    managementLoginAuthCodeSchema,
    managementLoginAuthDeviceSchema,
    managementLoginAuthConsentSchema,
    managementLoginPasskeyOptionsSchema,
    managementLoginAuthCodePasskeySchema,
    managementLoginAuthDevicePasskeySchema,
  ]),
})

export type ManagementLoginOptions = a.InferInput<typeof managementLoginOptionsSchema>
