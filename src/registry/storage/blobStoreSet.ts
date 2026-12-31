import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapSetResponse } from "../../jmap/jmapSetResponse.js"
import type { RegistryCreated } from "../RegistryCreated.js"
import { registrySet } from "../registrySet.js"
import { type BlobStoreSetOptions, blobStoreSetOptionsSchema } from "./blobStoreSetOptionsSchema.js"

export async function blobStoreSet(options: BlobStoreSetOptions): PromiseResult<JmapSetResponse<RegistryCreated>> {
  const op = "blobStoreSet"
  const parsed = a.safeParse(blobStoreSetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  const response = await registrySet({ config, objectType: "BlobStore", ...args })
  if (!response.success) return createResultError(op, response.errorMessage, response.errorData)
  return response
}
