import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"
import { registryObjectTypeSchema } from "./registryObjectTypeSchema.js"

export const registryGetOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  objectType: registryObjectTypeSchema,
  ids: a.optional(a.array(a.string())),
  properties: a.optional(a.array(a.string())),
  accountId: a.optional(a.string()),
})

export type RegistryGetOptions = a.InferInput<typeof registryGetOptionsSchema>
