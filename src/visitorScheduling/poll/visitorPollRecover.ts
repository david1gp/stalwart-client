import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorEmptyResponse, VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import { type VisitorPollRecoverOptions, visitorPollRecoverOptionsSchema } from "./visitorPollRecoverOptionsSchema.js"

/**
 * `POST /api/poll/recover` — mail the edit link to `email` for the poll at `path` (`crates/scheduling/src/poll/vote.rs`).
 * The reply is only the server clock, whether or not a response matched, so nothing about the address leaks.
 * `pow` solves the `recover` challenge when issued. Anonymous. Rate-limited. `invalid` (400) for a malformed email.
 */
export async function visitorPollRecover(
  options: VisitorPollRecoverOptions,
): VisitorSchedulingPromiseResult<VisitorEmptyResponse> {
  const op = "visitorPollRecover"
  const parsed = a.safeParse(visitorPollRecoverOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorEmptyResponse>({ config, endpoint: "poll/recover", body })
}
