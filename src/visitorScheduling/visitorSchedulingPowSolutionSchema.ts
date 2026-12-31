import * as a from "valibot"

export const visitorSchedulingPowSolutionSchema = a.optional(
  a.object({
    challenge: a.pipe(a.string(), a.minLength(1)),
    nonce: a.pipe(a.number(), a.integer(), a.minValue(0)),
  }),
)

export type VisitorSchedulingPowSolution = a.InferOutput<typeof visitorSchedulingPowSolutionSchema>
