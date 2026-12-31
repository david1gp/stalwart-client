import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorPollPage } from "./VisitorPollResponses.js"
import { type VisitorPollGetOptions, visitorPollGetOptionsSchema } from "./visitorPollGetOptionsSchema.js"

export async function visitorPollGet(options: VisitorPollGetOptions): VisitorSchedulingPromiseResult<VisitorPollPage> {
  const op = "visitorPollGet"
  const parsed = a.safeParse(visitorPollGetOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, bearer, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorPollPage>({ config, endpoint: "poll/get", body, bearer })
}
