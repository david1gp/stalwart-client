import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const blobHttpUploadOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  accountId: a.optional(a.string()),
  data: a.union([a.string(), a.instance(Uint8Array)]),
  contentType: a.optional(a.string()),
})

export type BlobHttpUploadOptions = a.InferInput<typeof blobHttpUploadOptionsSchema>
