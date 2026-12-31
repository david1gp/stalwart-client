import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryDataStore } from "../generated/RegistryDataStore.js"
import { registryGet } from "../registryGet.js"
import { type DataStoreGetOptions, dataStoreGetOptionsSchema } from "./dataStoreGetOptionsSchema.js"

export async function dataStoreGet(options: DataStoreGetOptions): PromiseResult<JmapGetResponse<RegistryDataStore>> {
  const op = "dataStoreGet"
  const parsed = a.safeParse(dataStoreGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryGet({ config, objectType: "DataStore", ...args })
}
