import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorPollVoteResponse } from "./VisitorPollResponses.js"
import { type VisitorPollVerifyOptions, visitorPollVerifyOptionsSchema } from "./visitorPollVerifyOptionsSchema.js"

/**
 * `POST /api/poll/verify` — confirm the voter's email with the emailed `code` (`crates/scheduling/src/poll/vote.rs`).
 * Anonymous; no proof-of-work. A wrong code answers `wrongCode` (400) with `attemptsLeft`; `expired` is 410.
 * Replies with the same shape as `vote`.
 */
export async function visitorPollVerify(
  options: VisitorPollVerifyOptions,
): VisitorSchedulingPromiseResult<VisitorPollVoteResponse> {
  const op = "visitorPollVerify"
  const parsed = a.safeParse(visitorPollVerifyOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorPollVoteResponse>({ config, endpoint: "poll/verify", body })
}
