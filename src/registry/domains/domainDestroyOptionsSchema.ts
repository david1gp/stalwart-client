import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"

export const domainDestroyOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  id: a.string(),
})

export type DomainDestroyOptions = a.InferInput<typeof domainDestroyOptionsSchema>
