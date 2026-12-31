import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapSetResponse } from "../../jmap/jmapSetResponse.js"
import type { RegistryCreated } from "../RegistryCreated.js"
import { registrySet } from "../registrySet.js"
import {
  type SpfReportSettingsSetOptions,
  spfReportSettingsSetOptionsSchema,
} from "./spfReportSettingsSetOptionsSchema.js"

export async function spfReportSettingsSet(
  options: SpfReportSettingsSetOptions,
): PromiseResult<JmapSetResponse<RegistryCreated>> {
  const op = "spfReportSettingsSet"
  const parsed = a.safeParse(spfReportSettingsSetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return registrySet({ ...parsed.output, objectType: "SpfReportSettings" })
}
