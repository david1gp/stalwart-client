import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const managementClientInfoOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  query: a.pipe(a.string(), a.minLength(1)),
})

export type ManagementClientInfoOptions = a.InferInput<typeof managementClientInfoOptionsSchema>
