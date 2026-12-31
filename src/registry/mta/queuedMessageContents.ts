import * as a from "valibot"
import { createResult, createResultError, type PromiseResult } from "#result"
import { jmapDownload } from "../../jmap/jmapDownload.js"
import {
  type QueuedMessageContentsOptions,
  queuedMessageContentsOptionsSchema,
} from "./queuedMessageContentsOptionsSchema.js"
import { queuedMessageGet } from "./queuedMessageGet.js"

export async function queuedMessageContents(options: QueuedMessageContentsOptions): PromiseResult<string> {
  const op = "queuedMessageContents"
  const parsed = a.safeParse(queuedMessageContentsOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const got = await queuedMessageGet({ config: parsed.output.config, ids: [parsed.output.id] })
  if (!got.success) return got
  const message = got.data.list[0]
  if (message === undefined) return createResultError(op, `QueuedMessage ${parsed.output.id} not found`)
  const accountId = parsed.output.accountId ?? (typeof got.data.accountId === "string" ? got.data.accountId : undefined)
  if (accountId === undefined) return createResultError(op, `QueuedMessage ${parsed.output.id} returned no accountId`)
  const downloaded = await jmapDownload({
    config: parsed.output.config,
    accountId,
    blobId: message.blobId,
    name: `${parsed.output.id}.eml`,
  })
  if (!downloaded.success) return downloaded
  return createResult(new TextDecoder().decode(downloaded.data))
}
