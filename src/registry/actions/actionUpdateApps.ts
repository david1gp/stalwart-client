import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import { actionRun } from "./actionRun.js"
import { type ActionUpdateAppsOptions, actionUpdateAppsOptionsSchema } from "./actionUpdateAppsOptionsSchema.js"

export async function actionUpdateApps(options: ActionUpdateAppsOptions): PromiseResult<string> {
  const op = "actionUpdateApps"
  const parsed = a.safeParse(actionUpdateAppsOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return actionRun({ ...parsed.output, action: { "@type": "UpdateApps" } })
}
