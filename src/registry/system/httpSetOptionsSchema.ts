import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"

export const httpSetOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  patch: a.record(a.string(), a.unknown()),
  accountId: a.optional(a.string()),
})

export type HttpSetOptions = a.InferInput<typeof httpSetOptionsSchema>
