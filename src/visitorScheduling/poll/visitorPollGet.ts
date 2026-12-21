import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorPollPage } from "./VisitorPollResponses.js"
import { type VisitorPollGetOptions, visitorPollGetOptionsSchema } from "./visitorPollGetOptionsSchema.js"

/**
 * `POST /api/poll/get` — read a poll page by `path` (`crates/scheduling/src/poll/view.rs`). Anonymous. A signed-in
 * visitor may pass `bearer` to get their own `me` and `permissions`. `token` identifies the caller's response.
 * Unpublished or unknown polls answer `notAvailable` (404). Rate-limited.
 */
export async function visitorPollGet(options: VisitorPollGetOptions): VisitorSchedulingPromiseResult<VisitorPollPage> {
  const op = "visitorPollGet"
  const parsed = a.safeParse(visitorPollGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, bearer, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorPollPage>({ config, endpoint: "poll/get", body, bearer })
}
