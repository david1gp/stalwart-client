import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapQueryResponse } from "../../jmap/jmapQueryResponse.js"
import { registryQuery } from "../registryQuery.js"
import {
  type DmarcExternalReportQueryOptions,
  dmarcExternalReportQueryOptionsSchema,
} from "./dmarcExternalReportQueryOptionsSchema.js"

export async function dmarcExternalReportQuery(
  options: DmarcExternalReportQueryOptions,
): PromiseResult<JmapQueryResponse> {
  const op = "dmarcExternalReportQuery"
  const parsed = a.safeParse(dmarcExternalReportQueryOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryQuery({ config, objectType: "DmarcExternalReport", ...args })
}
