import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorPollPrefsResponse } from "./VisitorPollResponses.js"
import { type VisitorPollPrefsOptions, visitorPollPrefsOptionsSchema } from "./visitorPollPrefsOptionsSchema.js"

export async function visitorPollPrefs(
  options: VisitorPollPrefsOptions,
): VisitorSchedulingPromiseResult<VisitorPollPrefsResponse> {
  const op = "visitorPollPrefs"
  const parsed = a.safeParse(visitorPollPrefsOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorPollPrefsResponse>({ config, endpoint: "poll/prefs", body })
}
