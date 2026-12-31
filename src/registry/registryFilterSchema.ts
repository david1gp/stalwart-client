import * as a from "valibot"

export const registryFilterSchema = a.record(a.string(), a.union([a.string(), a.number(), a.boolean(), a.null()]))

export type RegistryFilter = a.InferOutput<typeof registryFilterSchema>
