import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import type { JmapSetResponse } from "../../jmap/jmapSetResponse.js"
import type { RegistryCreated } from "../RegistryCreated.js"
import { registrySet } from "../registrySet.js"
import { type ActionSetOptions, actionSetOptionsSchema } from "./actionSetOptionsSchema.js"

export async function actionSet(options: ActionSetOptions): PromiseResult<JmapSetResponse<RegistryCreated>> {
  const op = "actionSet"
  const parsed = a.safeParse(actionSetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const response = await registrySet({ ...parsed.output, objectType: "Action" })
  if (!response.success) return createResultError(op, response.errorMessage, response.errorData)
  return response
}
