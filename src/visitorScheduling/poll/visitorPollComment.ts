import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorPollCommentResponse } from "./VisitorPollResponses.js"
import { type VisitorPollCommentOptions, visitorPollCommentOptionsSchema } from "./visitorPollCommentOptionsSchema.js"

export async function visitorPollComment(
  options: VisitorPollCommentOptions,
): VisitorSchedulingPromiseResult<VisitorPollCommentResponse> {
  const op = "visitorPollComment"
  const parsed = a.safeParse(visitorPollCommentOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, bearer, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorPollCommentResponse>({ config, endpoint: "poll/comment", body, bearer })
}
