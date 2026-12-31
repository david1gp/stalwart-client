import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryBlobStore } from "../generated/RegistryBlobStore.js"
import { registryGet } from "../registryGet.js"
import { type BlobStoreGetOptions, blobStoreGetOptionsSchema } from "./blobStoreGetOptionsSchema.js"

export async function blobStoreGet(options: BlobStoreGetOptions): PromiseResult<JmapGetResponse<RegistryBlobStore>> {
  const op = "blobStoreGet"
  const parsed = a.safeParse(blobStoreGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryGet({ config, objectType: "BlobStore", ...args })
}
