import type { ResultErr, ResultOk } from "#result"

/** Proof-of-work challenge (`Challenge`, `crates/scheduling/src/api/mod.rs`). `expires` is Unix seconds. */
export type VisitorChallenge = {
  challenge: string
  difficulty: number
  expires: number
}

/** Signed-in visitor (`SignedIn`). `email` is `null` when the account has no address. */
export type VisitorSignedIn = {
  name: string
  email: string | null
}

/** Brand for the page (`LocalizedBrand`, `crates/common/src/brand/public.rs`). Community fields; open-ended. */
export type VisitorBrand = Record<string, unknown>

/** `POST /api/pow` reply (`PowResponse`): a challenge to solve before a protected action. */
export type VisitorPowChallengeResponse = {
  now: number
} & VisitorChallenge

/** Empty reply (`Empty`): only the server clock. */
export type VisitorEmptyResponse = {
  now: number
}

/**
 * Error body of every non-2xx visitor reply (`ErrorBody`). Match on `error`:
 * `notAvailable` 404, `disabled` 404, `signInRequired` 401 (`audience`), `forbidden` 403,
 * `captchaRequired` 403 (`challenge`), `rateLimited` 429 (`retryAfter`), `invalid` 400 (`fields`),
 * `wrongCode` 400 (`attemptsLeft`), `expired` 410, `taken` 409 (`reason`), `closed` 409 (`reason`, `status`),
 * `full` 409, `serverError` 500.
 */
export type VisitorSchedulingErrorBody = {
  error: string
  now: number
  audience?: string
  retryAfter?: number
  challenge?: VisitorChallenge
  fields?: { field: string; reason: string }[]
  attemptsLeft?: number
  reason?: string
  status?: string
}

/**
 * Failed visitor reply. The usual `ResultErr` fields are unchanged (`errorData` is still the raw JSON body and
 * `statusCode` the HTTP status). `visitorError` is the parsed `VisitorSchedulingErrorBody`, present when the body
 * is a visitor error body. Read it for `attemptsLeft` (`wrongCode`), `challenge` (`captchaRequired`),
 * `retryAfter` (`rateLimited`), `reason` and `status` (`closed`, `taken`).
 */
export type VisitorSchedulingResultErr = ResultErr & { visitorError?: VisitorSchedulingErrorBody }

/** Result of every visitor call: `ResultOk<T>`, or a failure that may carry `visitorError`. */
export type VisitorSchedulingPromiseResult<T> = Promise<ResultOk<T> | VisitorSchedulingResultErr>
