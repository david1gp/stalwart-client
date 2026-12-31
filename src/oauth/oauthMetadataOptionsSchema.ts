import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const oauthMetadataOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
})

export type OauthMetadataOptions = a.InferInput<typeof oauthMetadataOptionsSchema>
