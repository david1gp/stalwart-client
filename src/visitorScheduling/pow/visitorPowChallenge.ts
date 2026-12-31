import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorPowChallengeResponse, VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import {
  type VisitorPowChallengeOptions,
  visitorPowChallengeOptionsSchema,
} from "./visitorPowChallengeOptionsSchema.js"

export async function visitorPowChallenge(
  options: VisitorPowChallengeOptions,
): VisitorSchedulingPromiseResult<VisitorPowChallengeResponse> {
  const op = "visitorPowChallenge"
  const parsed = a.safeParse(visitorPowChallengeOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorPowChallengeResponse>({ config, endpoint: "pow", body })
}
