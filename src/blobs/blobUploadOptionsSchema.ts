import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const blobUploadOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  accountId: a.optional(a.string()),
  create: a.record(a.string(), a.record(a.string(), a.unknown())),
})

export type BlobUploadOptions = a.InferInput<typeof blobUploadOptionsSchema>
