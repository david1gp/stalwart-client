import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const oauthTokenOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  grantType: a.picklist(["authorization_code", "urn:ietf:params:oauth:grant-type:device_code", "refresh_token"]),
  code: a.optional(a.string()),
  deviceCode: a.optional(a.string()),
  refreshToken: a.optional(a.string()),
  clientId: a.optional(a.string()),
  clientSecret: a.optional(a.string()),
  redirectUri: a.optional(a.string()),
  codeVerifier: a.optional(a.string()),
  scope: a.optional(a.string()),
  clientAuth: a.optional(a.picklist(["none", "client_secret_post", "client_secret_basic"])),
})

export type OauthTokenOptions = a.InferInput<typeof oauthTokenOptionsSchema>
