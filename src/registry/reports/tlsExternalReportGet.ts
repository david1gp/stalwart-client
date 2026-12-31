import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryTlsExternalReport } from "../generated/RegistryTlsExternalReport.js"
import { registryGet } from "../registryGet.js"
import {
  type TlsExternalReportGetOptions,
  tlsExternalReportGetOptionsSchema,
} from "./tlsExternalReportGetOptionsSchema.js"

export async function tlsExternalReportGet(
  options: TlsExternalReportGetOptions,
): PromiseResult<JmapGetResponse<RegistryTlsExternalReport>> {
  const op = "tlsExternalReportGet"
  const parsed = a.safeParse(tlsExternalReportGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryGet({ config, objectType: "TlsExternalReport", ...args })
}
