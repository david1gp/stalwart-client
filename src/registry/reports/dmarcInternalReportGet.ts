import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryDmarcInternalReport } from "../generated/RegistryDmarcInternalReport.js"
import { registryGet } from "../registryGet.js"
import {
  type DmarcInternalReportGetOptions,
  dmarcInternalReportGetOptionsSchema,
} from "./dmarcInternalReportGetOptionsSchema.js"

export async function dmarcInternalReportGet(
  options: DmarcInternalReportGetOptions,
): PromiseResult<JmapGetResponse<RegistryDmarcInternalReport>> {
  const op = "dmarcInternalReportGet"
  const parsed = a.safeParse(dmarcInternalReportGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryGet({ config, objectType: "DmarcInternalReport", ...args })
}
