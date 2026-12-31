import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapQueryResponse } from "../../jmap/jmapQueryResponse.js"
import { registryQuery } from "../registryQuery.js"
import {
  type DmarcInternalReportQueryOptions,
  dmarcInternalReportQueryOptionsSchema,
} from "./dmarcInternalReportQueryOptionsSchema.js"

export async function dmarcInternalReportQuery(
  options: DmarcInternalReportQueryOptions,
): PromiseResult<JmapQueryResponse> {
  const op = "dmarcInternalReportQuery"
  const parsed = a.safeParse(dmarcInternalReportQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryQuery({ config, objectType: "DmarcInternalReport", ...args })
}
