import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const principalGetAvailabilityOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  accountId: a.optional(a.string()),
  id: a.string(),
  utcStart: a.string(),
  utcEnd: a.string(),
  showDetails: a.optional(a.boolean()),
  eventProperties: a.optional(a.array(a.string())),
})

export type PrincipalGetAvailabilityOptions = a.InferInput<typeof principalGetAvailabilityOptionsSchema>
