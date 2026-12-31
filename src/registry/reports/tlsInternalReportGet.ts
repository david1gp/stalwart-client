import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryTlsInternalReport } from "../generated/RegistryTlsInternalReport.js"
import { registryGet } from "../registryGet.js"
import {
  type TlsInternalReportGetOptions,
  tlsInternalReportGetOptionsSchema,
} from "./tlsInternalReportGetOptionsSchema.js"

export async function tlsInternalReportGet(
  options: TlsInternalReportGetOptions,
): PromiseResult<JmapGetResponse<RegistryTlsInternalReport>> {
  const op = "tlsInternalReportGet"
  const parsed = a.safeParse(tlsInternalReportGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryGet({ config, objectType: "TlsInternalReport", ...args })
}
