import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const blobDownloadOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  accountId: a.optional(a.string()),
  blobId: a.string(),
  name: a.optional(a.string()),
  accept: a.optional(a.string()),
  range: a.optional(a.pipe(a.string(), a.regex(/^bytes=(?:\d+-\d*|-\d+)$/))),
  ifRange: a.optional(a.pipe(a.string(), a.regex(/^"[\x21\x23-\x7e]*"$/))),
})

export type BlobDownloadOptions = a.InferInput<typeof blobDownloadOptionsSchema>
