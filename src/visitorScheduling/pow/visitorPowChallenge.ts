import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorPowChallengeResponse, VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import {
  type VisitorPowChallengeOptions,
  visitorPowChallengeOptionsSchema,
} from "./visitorPowChallengeOptionsSchema.js"

/**
 * `POST /api/pow` — issue a proof-of-work challenge for a protected action (`crates/scheduling/src/api/guard.rs`).
 * Solve it (`SHA-256(challenge + ":" + nonce)` with `difficulty` leading zero bits) and send the solution as `pow`
 * on the action. Anonymous. `invalid` (400, `action`) for an unknown action; `notAvailable` (404) when the target
 * cannot be resolved.
 */
export async function visitorPowChallenge(
  options: VisitorPowChallengeOptions,
): VisitorSchedulingPromiseResult<VisitorPowChallengeResponse> {
  const op = "visitorPowChallenge"
  const parsed = a.safeParse(visitorPowChallengeOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorPowChallengeResponse>({ config, endpoint: "pow", body })
}
