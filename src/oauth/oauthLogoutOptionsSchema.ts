import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const oauthLogoutOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  clientId: a.optional(a.string()),
  postLogoutRedirectUri: a.optional(a.string()),
  state: a.optional(a.string()),
  idTokenHint: a.optional(a.string()),
})

export type OauthLogoutOptions = a.InferInput<typeof oauthLogoutOptionsSchema>
