import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const scimResourceTypesOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  name: a.optional(a.picklist(["User", "Group"])),
})

export type ScimResourceTypesOptions = a.InferInput<typeof scimResourceTypesOptionsSchema>
