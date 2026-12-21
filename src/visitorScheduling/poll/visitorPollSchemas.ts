import * as a from "valibot"

/** Poll path, `<organizer>/<slug>` as shown in the poll URL. Non-empty. */
export const visitorPollPathSchema = a.pipe(a.string(), a.minLength(1))

/** Opaque edit, verify, or prefs link token of a poll response. Non-empty. */
export const visitorPollTokenSchema = a.pipe(a.string(), a.minLength(1))

/** Answer for one option of a `times` poll (`PollAnswer`, `crates/registry`). `ifNeedBe` only when the poll allows it. */
export const visitorPollAnswerSchema = a.picklist(["no", "ifNeedBe", "yes"])

/** Optional, non-negative whole number for counts and Unix seconds that may be zero. */
export const visitorPollNonNegativeIntSchema = a.pipe(a.number(), a.integer(), a.minValue(0))
