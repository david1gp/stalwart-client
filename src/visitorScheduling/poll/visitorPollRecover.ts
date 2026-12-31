import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorEmptyResponse, VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import { type VisitorPollRecoverOptions, visitorPollRecoverOptionsSchema } from "./visitorPollRecoverOptionsSchema.js"

export async function visitorPollRecover(
  options: VisitorPollRecoverOptions,
): VisitorSchedulingPromiseResult<VisitorEmptyResponse> {
  const op = "visitorPollRecover"
  const parsed = a.safeParse(visitorPollRecoverOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorEmptyResponse>({ config, endpoint: "poll/recover", body })
}
