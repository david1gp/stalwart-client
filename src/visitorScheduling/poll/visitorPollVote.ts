import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorPollVoteResponse } from "./VisitorPollResponses.js"
import { type VisitorPollVoteOptions, visitorPollVoteOptionsSchema } from "./visitorPollVoteOptionsSchema.js"

/**
 * `POST /api/poll/vote` — cast, change, or decline a vote (`crates/scheduling/src/poll/vote.rs`). `pow` solves the
 * `vote` challenge when issued. `bearer` identifies a signed-in voter. The reply carries `verify` when an email
 * code or link is still needed. Errors: `invalid` (400, `fields`), `forbidden` (403), `closed`/`full` (409),
 * `rateLimited` (429), `captchaRequired` (403).
 */
export async function visitorPollVote(
  options: VisitorPollVoteOptions,
): VisitorSchedulingPromiseResult<VisitorPollVoteResponse> {
  const op = "visitorPollVote"
  const parsed = a.safeParse(visitorPollVoteOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, bearer, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorPollVoteResponse>({ config, endpoint: "poll/vote", body, bearer })
}
