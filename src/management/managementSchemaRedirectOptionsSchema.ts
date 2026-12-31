import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const managementSchemaRedirectOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
})

export type ManagementSchemaRedirectOptions = a.InferInput<typeof managementSchemaRedirectOptionsSchema>
