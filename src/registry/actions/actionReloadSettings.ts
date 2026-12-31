import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import {
  type ActionReloadSettingsOptions,
  actionReloadSettingsOptionsSchema,
} from "./actionReloadSettingsOptionsSchema.js"
import { actionRun } from "./actionRun.js"

export async function actionReloadSettings(options: ActionReloadSettingsOptions): PromiseResult<string> {
  const op = "actionReloadSettings"
  const parsed = a.safeParse(actionReloadSettingsOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return actionRun({ ...parsed.output, action: { "@type": "ReloadSettings" } })
}
