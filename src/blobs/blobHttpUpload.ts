import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import { type JmapUploadResult, jmapUpload } from "../jmap/jmapUpload.js"
import { blobAccountIdResolve } from "./blobAccountIdResolve.js"
import { type BlobHttpUploadOptions, blobHttpUploadOptionsSchema } from "./blobHttpUploadOptionsSchema.js"

export async function blobHttpUpload(options: BlobHttpUploadOptions): PromiseResult<JmapUploadResult> {
  const op = "blobHttpUpload"
  const parsed = a.safeParse(blobHttpUploadOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const resolved = await blobAccountIdResolve({
    config: parsed.output.config,
    accountId: parsed.output.accountId,
  })
  if (!resolved.success) return resolved
  return jmapUpload({
    config: parsed.output.config,
    accountId: resolved.data.accountId,
    data: parsed.output.data,
    contentType: parsed.output.contentType,
    session: resolved.data.session,
  })
}
