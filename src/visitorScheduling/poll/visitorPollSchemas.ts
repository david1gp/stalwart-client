import * as a from "valibot"

export const visitorPollPathSchema = a.pipe(a.string(), a.minLength(1))

export const visitorPollTokenSchema = a.pipe(a.string(), a.minLength(1))

export const visitorPollAnswerSchema = a.picklist(["no", "ifNeedBe", "yes"])

export const visitorPollNonNegativeIntSchema = a.pipe(a.number(), a.integer(), a.minValue(0))
