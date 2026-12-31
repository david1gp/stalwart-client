import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import type { RegistryActionCreate } from "../generated/RegistryActionCreate.js"

export const actionRunOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  action: a.record(a.string(), a.unknown()),
  accountId: a.optional(a.string()),
})

export type ActionRunOptions = Omit<a.InferInput<typeof actionRunOptionsSchema>, "action"> & {
  action: RegistryActionCreate
}
