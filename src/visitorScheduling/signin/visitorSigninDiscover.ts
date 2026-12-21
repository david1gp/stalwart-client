import * as a from "valibot"
import { createResultError } from "#result"
import type { VisitorSchedulingPromiseResult } from "../VisitorSchedulingShared.js"
import { visitorSchedulingRequest } from "../visitorSchedulingRequest.js"
import type { VisitorSigninDiscoverResponse } from "./VisitorSigninResponses.js"
import {
  type VisitorSigninDiscoverOptions,
  visitorSigninDiscoverOptionsSchema,
} from "./visitorSigninDiscoverOptionsSchema.js"

/**
 * `POST /api/signin/discover` — find out how an email's domain signs in (`crates/scheduling/src/api/signin.rs`).
 * `provider` `local` means sign in on this server (`issuer` is this server). `external` means use the external
 * OpenID Connect issuer at `authorizationEndpoint` with `scope`; `resource` is set for the Pages client. Anonymous.
 */
export async function visitorSigninDiscover(
  options: VisitorSigninDiscoverOptions,
): VisitorSchedulingPromiseResult<VisitorSigninDiscoverResponse> {
  const op = "visitorSigninDiscover"
  const parsed = a.safeParse(visitorSigninDiscoverOptionsSchema, options)
  if (!parsed.success) return createResultError(op, a.summarize(parsed.issues))
  const { config, ...body } = parsed.output
  return visitorSchedulingRequest<VisitorSigninDiscoverResponse>({ config, endpoint: "signin/discover", body })
}
