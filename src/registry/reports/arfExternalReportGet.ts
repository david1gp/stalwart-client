import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapGetResponse } from "../../jmap/jmapGetResponse.js"
import type { RegistryArfExternalReport } from "../generated/RegistryArfExternalReport.js"
import { registryGet } from "../registryGet.js"
import {
  type ArfExternalReportGetOptions,
  arfExternalReportGetOptionsSchema,
} from "./arfExternalReportGetOptionsSchema.js"

export async function arfExternalReportGet(
  options: ArfExternalReportGetOptions,
): PromiseResult<JmapGetResponse<RegistryArfExternalReport>> {
  const op = "arfExternalReportGet"
  const parsed = a.safeParse(arfExternalReportGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...args } = parsed.output
  return registryGet({ config, objectType: "ArfExternalReport", ...args })
}
