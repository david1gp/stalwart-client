import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryArchivedItem } from "../generated/RegistryArchivedItem.js"
import { registryGet } from "../registryGet.js"
import { type ArchivedItemGetOptions, archivedItemGetOptionsSchema } from "./archivedItemGetOptionsSchema.js"

export async function archivedItemGet(
  options: ArchivedItemGetOptions,
): PromiseResult<JmapGetResponse<RegistryArchivedItem>> {
  const op = "archivedItemGet"
  const parsed = a.safeParse(archivedItemGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryGet({ config, objectType: "ArchivedItem", ...args })
}
