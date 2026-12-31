import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorSigninTokenResponse } from "./VisitorSigninResponses.js"
import { type VisitorSigninTokenOptions, visitorSigninTokenOptionsSchema } from "./visitorSigninTokenOptionsSchema.js"

export async function visitorSigninToken(
  options: VisitorSigninTokenOptions,
): VisitorSchedulingPromiseResult<VisitorSigninTokenResponse> {
  const op = "visitorSigninToken"
  const parsed = a.safeParse(visitorSigninTokenOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorSigninTokenResponse>({ config, endpoint: "signin/token", body })
}
