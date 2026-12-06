import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

/**
 * `blobDownload` arguments: `GET /jmap/download/{accountId}/{blobId}/{name}`
 * (`request.rs:163`). The `name` segment is required by the URL template;
 * `accept` overrides the content type.
 */
export const blobDownloadOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  accountId: a.optional(a.string()),
  blobId: a.string(),
  name: a.optional(a.string()),
  accept: a.optional(a.string()),
  /** One HTTP byte range, for example bytes=0-99, bytes=100-, or bytes=-100. */
  range: a.optional(a.pipe(a.string(), a.regex(/^bytes=(?:\d+-\d*|-\d+)$/))),
  /** A strong ETag to send with Range. A mismatch returns the full blob. */
  ifRange: a.optional(a.pipe(a.string(), a.regex(/^"[\x21\x23-\x7e]*"$/))),
})

export type BlobDownloadOptions = a.InferInput<typeof blobDownloadOptionsSchema>
