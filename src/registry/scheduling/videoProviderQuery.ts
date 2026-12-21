import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapQueryResponse } from "../../jmap/jmapQueryResponse.js"
import { registryQuery } from "../registryQuery.js"
import { type VideoProviderQueryOptions, videoProviderQueryOptionsSchema } from "./videoProviderQueryOptionsSchema.js"

/**
 * `x:VideoProvider/query` — list ids. Standard registry filters (property equality and `Is*` comparisons).
 * Requires `sysVideoProviderQuery`.
 */
export async function videoProviderQuery(options: VideoProviderQueryOptions): PromiseResult<JmapQueryResponse> {
  const op = "videoProviderQuery"
  const parsed = a.safeParse(videoProviderQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryQuery({ config, objectType: "VideoProvider", ...args })
}
