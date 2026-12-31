import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

const principalPatchSchema = a.record(a.string(), a.unknown())

export const principalSetOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  accountId: a.optional(a.string()),
  ifInState: a.optional(a.string()),
  create: a.optional(a.record(a.string(), principalPatchSchema)),
  update: a.optional(a.record(a.string(), principalPatchSchema)),
  destroy: a.optional(a.array(a.string())),
})

export type PrincipalSetOptions = a.InferInput<typeof principalSetOptionsSchema>
