import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const scimServiceProviderConfigOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
})

export type ScimServiceProviderConfigOptions = a.InferInput<typeof scimServiceProviderConfigOptionsSchema>
