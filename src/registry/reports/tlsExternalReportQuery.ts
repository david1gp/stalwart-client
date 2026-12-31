import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapQueryResponse } from "../../jmap/jmapQueryResponse.js"
import { registryQuery } from "../registryQuery.js"
import {
  type TlsExternalReportQueryOptions,
  tlsExternalReportQueryOptionsSchema,
} from "./tlsExternalReportQueryOptionsSchema.js"

export async function tlsExternalReportQuery(options: TlsExternalReportQueryOptions): PromiseResult<JmapQueryResponse> {
  const op = "tlsExternalReportQuery"
  const parsed = a.safeParse(tlsExternalReportQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryQuery({ config, objectType: "TlsExternalReport", ...args })
}
