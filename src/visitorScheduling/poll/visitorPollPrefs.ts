import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorPollPrefsResponse } from "./VisitorPollResponses.js"
import { type VisitorPollPrefsOptions, visitorPollPrefsOptionsSchema } from "./visitorPollPrefsOptionsSchema.js"

/**
 * `POST /api/poll/prefs` — update a voter's reminder, final-notice and unsubscribe preferences for a poll
 * (`crates/scheduling/src/poll/prefs.rs`). Authorised by the `token` alone (edit or mailed prefs link), so it is
 * anonymous. `unsubscribeAll` is `forbidden` (403) on an edit link. Replies with the stored preferences.
 */
export async function visitorPollPrefs(
  options: VisitorPollPrefsOptions,
): VisitorSchedulingPromiseResult<VisitorPollPrefsResponse> {
  const op = "visitorPollPrefs"
  const parsed = a.safeParse(visitorPollPrefsOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorPollPrefsResponse>({ config, endpoint: "poll/prefs", body })
}
