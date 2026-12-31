import * as a from "valibot"
import { createResultError, type PromiseResult } from "#result"
import {
  type ActionResumeMtaQueueOptions,
  actionResumeMtaQueueOptionsSchema,
} from "./actionResumeMtaQueueOptionsSchema.js"
import { actionRun } from "./actionRun.js"

export async function actionResumeMtaQueue(options: ActionResumeMtaQueueOptions): PromiseResult<string> {
  const op = "actionResumeMtaQueue"
  const parsed = a.safeParse(actionResumeMtaQueueOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  return actionRun({ ...parsed.output, action: { "@type": "ResumeMtaQueue" } })
}
