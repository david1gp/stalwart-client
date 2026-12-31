import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import { jmapDownload } from "../jmap/jmapDownload.js"
import { blobAccountIdResolve } from "./blobAccountIdResolve.js"
import { type BlobDownloadOptions, blobDownloadOptionsSchema } from "./blobDownloadOptionsSchema.js"

export async function blobDownload(options: BlobDownloadOptions): PromiseResult<Uint8Array> {
  const op = "blobDownload"
  const parsed = a.safeParse(blobDownloadOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  if (parsed.output.ifRange !== undefined && parsed.output.range === undefined) {
    return createResultError(op, "ifRange requires a byte range")
  }
  const resolved = await blobAccountIdResolve({
    config: parsed.output.config,
    accountId: parsed.output.accountId,
  })
  if (!resolved.success) return resolved
  return jmapDownload({
    config: parsed.output.config,
    accountId: resolved.data.accountId,
    blobId: parsed.output.blobId,
    name: parsed.output.name ?? parsed.output.blobId,
    accept: parsed.output.accept,
    range: parsed.output.range,
    ifRange: parsed.output.ifRange,
    session: resolved.data.session,
  })
}
