import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorPollCommentResponse } from "./VisitorPollResponses.js"
import { type VisitorPollCommentOptions, visitorPollCommentOptionsSchema } from "./visitorPollCommentOptionsSchema.js"

/**
 * `POST /api/poll/comment` — post a comment on a poll (`crates/scheduling/src/poll/comment.rs`). Replies with the
 * poll's comments after the post. `pow` solves the `comment` challenge when issued. `bearer` identifies a signed-in
 * author. `closed` (409) when comments are off or the poll is not open; `invalid` (400) for missing or too long text.
 */
export async function visitorPollComment(
  options: VisitorPollCommentOptions,
): VisitorSchedulingPromiseResult<VisitorPollCommentResponse> {
  const op = "visitorPollComment"
  const parsed = a.safeParse(visitorPollCommentOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, bearer, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorPollCommentResponse>({ config, endpoint: "poll/comment", body, bearer })
}
