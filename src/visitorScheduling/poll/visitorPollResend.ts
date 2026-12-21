import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorPollVoteResponse } from "./VisitorPollResponses.js"
import { type VisitorPollResendOptions, visitorPollResendOptionsSchema } from "./visitorPollResendOptionsSchema.js"

/**
 * `POST /api/poll/resend` — send the verification code for a response still awaiting it
 * (`crates/scheduling/src/poll/vote.rs`). `pow` solves the `vote` challenge when issued. Rate-limited
 * (`rateLimited`, 429, with `retryAfter`). Replies with the same shape as `vote`.
 */
export async function visitorPollResend(
  options: VisitorPollResendOptions,
): VisitorSchedulingPromiseResult<VisitorPollVoteResponse> {
  const op = "visitorPollResend"
  const parsed = a.safeParse(visitorPollResendOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorPollVoteResponse>({ config, endpoint: "poll/resend", body })
}
