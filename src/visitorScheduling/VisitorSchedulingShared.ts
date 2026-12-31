import type { ResultErr, ResultOk } from "#result"

export type VisitorChallenge = {
  challenge: string
  difficulty: number
  expires: number
}

export type VisitorSignedIn = {
  name: string
  email: string | null
}

export type VisitorBrand = Record<string, unknown>

export type VisitorPowChallengeResponse = {
  now: number
} & VisitorChallenge

export type VisitorEmptyResponse = {
  now: number
}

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

export type VisitorSchedulingResultErr = ResultErr & { visitorError?: VisitorSchedulingErrorBody }

export type VisitorSchedulingPromiseResult<T> = Promise<ResultOk<T> | VisitorSchedulingResultErr>
