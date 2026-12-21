import * as a from "valibot"

/**
 * Solved proof-of-work (`PowSolution`). `challenge` is the token from a `challenge` object; `nonce` is an
 * unsigned integer such that `SHA-256(challenge + ":" + nonce)` has at least `difficulty` leading zero bits.
 */
export const visitorSchedulingPowSolutionSchema = a.optional(
  a.object({
    challenge: a.pipe(a.string(), a.minLength(1)),
    nonce: a.pipe(a.number(), a.integer(), a.minValue(0)),
  }),
)

export type VisitorSchedulingPowSolution = a.InferOutput<typeof visitorSchedulingPowSolutionSchema>
