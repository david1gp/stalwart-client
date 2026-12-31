import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapSetResponse } from "../../jmap/jmapSetResponse.js"
import type { RegistryCreated } from "../RegistryCreated.js"
import { registrySet } from "../registrySet.js"
import { type ReportDestroyOptions, reportDestroyOptionsSchema } from "./reportDestroyOptionsSchema.js"

export async function reportDestroy(options: ReportDestroyOptions): PromiseResult<JmapSetResponse<RegistryCreated>> {
  const op = "reportDestroy"
  const parsed = a.safeParse(reportDestroyOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, objectType, ids, accountId } = parsed.output
  const response = await registrySet({
    config,
    objectType,
    destroy: ids,
    ...(accountId !== undefined ? { accountId } : {}),
  })
  if (!response.success) return createResultError(op, response.errorMessage, response.errorData)
  return response
}
