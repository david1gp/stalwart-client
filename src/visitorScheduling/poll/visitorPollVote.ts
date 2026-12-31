import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorPollVoteResponse } from "./VisitorPollResponses.js"
import { type VisitorPollVoteOptions, visitorPollVoteOptionsSchema } from "./visitorPollVoteOptionsSchema.js"

export async function visitorPollVote(
  options: VisitorPollVoteOptions,
): VisitorSchedulingPromiseResult<VisitorPollVoteResponse> {
  const op = "visitorPollVote"
  const parsed = a.safeParse(visitorPollVoteOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, bearer, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorPollVoteResponse>({ config, endpoint: "poll/vote", body, bearer })
}
