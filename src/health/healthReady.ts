import * as a from "valibot"
import { createResult, createResultError, type PromiseResult } from "#result"
import { jmapHttpRequest } from "../jmap/jmapHttpRequest.js"
import { type HealthReadyOptions, healthReadyOptionsSchema } from "./healthReadyOptionsSchema.js"
import type { HealthStatus } from "./healthStatus.js"

const healthBodySchema = a.object({
  status: a.number(),
})

export async function healthReady(options: HealthReadyOptions): PromiseResult<HealthStatus> {
  const op = "healthReady"
  const parsed = a.safeParse(healthReadyOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const raw = await jmapHttpRequest<unknown>({
    config: parsed.output.config,
    method: "GET",
    path: "/healthz/ready",
    auth: false,
  })
  if (!raw.success) {
    if (raw.errorData !== undefined && raw.errorData !== null) {
      try {
        const body = a.safeParse(healthBodySchema, JSON.parse(raw.errorData))
        if (body.success) return createResult({ ok: false, status: body.output.status })
      } catch {}
    }
    return raw
  }
  const body = a.safeParse(healthBodySchema, raw.data)
  if (!body.success) {
    return createResultError(op, "Unexpected health response shape", JSON.stringify(raw.data))
  }
  return createResult({ ok: body.output.status >= 200 && body.output.status < 300, status: body.output.status })
}
