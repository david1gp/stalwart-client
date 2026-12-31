import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const scimSchemasOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  id: a.optional(a.pipe(a.string(), a.minLength(1))),
})

export type ScimSchemasOptions = a.InferInput<typeof scimSchemasOptionsSchema>
