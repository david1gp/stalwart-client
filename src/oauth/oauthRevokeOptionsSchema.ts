import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const oauthRevokeOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  token: a.pipe(a.string(), a.minLength(1)),
  clientId: a.optional(a.string()),
  clientSecret: a.optional(a.string()),
  clientAuth: a.optional(a.picklist(["none", "client_secret_post", "client_secret_basic"])),
})

export type OauthRevokeOptions = a.InferInput<typeof oauthRevokeOptionsSchema>
