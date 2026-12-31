import * as a from "valibot"
import { createResult, createResultError, type PromiseResult } from "#result"
import { jmapHttpRequest } from "../jmap/jmapHttpRequest.js"
import type { SseEvent } from "../jmap/sseEvent.js"
import { sseEventsParse } from "../jmap/sseEventsParse.js"
import { type LiveTracingOptions, liveTracingOptionsSchema } from "./liveTracingOptionsSchema.js"

export async function liveTracing(options: LiveTracingOptions): PromiseResult<SseEvent[]> {
  const op = "liveTracing"
  const parsed = a.safeParse(liveTracingOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, token, maxEvents } = parsed.output
  const stream = await jmapHttpRequest({
    config,
    method: "GET",
    path: "/api/live/tracing",
    query: { ...(token !== undefined ? { token } : {}) },
    responseType: "stream",
  })
  if (!stream.success) return stream
  const limit = maxEvents ?? 50
  const events: SseEvent[] = []
  try {
    for await (const event of sseEventsParse(stream.data)) {
      events.push(event)
      if (events.length >= limit) break
    }
  } catch (error) {
    return createResultError(
      op,
      "Reading the tracing stream failed",
      error instanceof Error ? error.message : String(error),
    )
  } finally {
    try {
      await stream.data.cancel()
    } catch {}
  }
  return createResult(events)
}
