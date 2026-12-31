import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const oauthIntrospectOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  token: a.pipe(a.string(), a.minLength(1)),
})

export type OauthIntrospectOptions = a.InferInput<typeof oauthIntrospectOptionsSchema>
