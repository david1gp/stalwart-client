import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorPollOrganizerResponse } from "./VisitorPollResponses.js"
import {
  type VisitorPollOrganizerOptions,
  visitorPollOrganizerOptionsSchema,
} from "./visitorPollOrganizerOptionsSchema.js"

export async function visitorPollOrganizer(
  options: VisitorPollOrganizerOptions,
): VisitorSchedulingPromiseResult<VisitorPollOrganizerResponse> {
  const op = "visitorPollOrganizer"
  const parsed = a.safeParse(visitorPollOrganizerOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, bearer, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorPollOrganizerResponse>({ config, endpoint: "poll/organizer", body, bearer })
}
