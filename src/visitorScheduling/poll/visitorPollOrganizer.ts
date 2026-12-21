import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorPollOrganizerResponse } from "./VisitorPollResponses.js"
import {
  type VisitorPollOrganizerOptions,
  visitorPollOrganizerOptionsSchema,
} from "./visitorPollOrganizerOptionsSchema.js"

/**
 * `POST /api/poll/organizer` — run an organizer action on a poll (`crates/scheduling/src/poll/organizer.rs`).
 * Requires `bearer` of the organizer's account (mandatory, checked before any request). Without a valid bearer the
 * server answers `signInRequired` (401, `audience` `signedIn`, on `visitorError`), and a signed-in non-organizer gets
 * `forbidden` (403). Replies with the refreshed poll page plus what
 * the action did (`reminded`, `reason`, `invited`), or an empty reply after `delete`.
 */
export async function visitorPollOrganizer(
  options: VisitorPollOrganizerOptions,
): VisitorSchedulingPromiseResult<VisitorPollOrganizerResponse> {
  const op = "visitorPollOrganizer"
  const parsed = a.safeParse(visitorPollOrganizerOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, bearer, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorPollOrganizerResponse>({ config, endpoint: "poll/organizer", body, bearer })
}
