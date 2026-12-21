import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorSigninTokenResponse } from "./VisitorSigninResponses.js"
import { type VisitorSigninTokenOptions, visitorSigninTokenOptionsSchema } from "./visitorSigninTokenOptionsSchema.js"

/**
 * `POST /api/signin/token` — exchange the external provider's authorization code for an access token
 * (`crates/scheduling/src/api/signin.rs`). Use the reply's `accessToken` as `bearer` on other visitor calls.
 * Anonymous. `invalid` (400) for a malformed `code`, `verifier` or disallowed `iss`; `expired` (410) when the provider
 * rejects the code; `notAvailable` (404) when the host or domain is not a Pages sign-in.
 */
export async function visitorSigninToken(
  options: VisitorSigninTokenOptions,
): VisitorSchedulingPromiseResult<VisitorSigninTokenResponse> {
  const op = "visitorSigninToken"
  const parsed = a.safeParse(visitorSigninTokenOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorSigninTokenResponse>({ config, endpoint: "signin/token", body })
}
