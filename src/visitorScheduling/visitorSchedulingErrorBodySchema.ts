import * as a from "valibot"

/**
 * Parsed `ErrorBody` of a non-2xx visitor reply (`crates/scheduling/src/api/mod.rs`). Optional fields are omitted by
 * the server when absent, never sent as `null`. Unknown fields are kept, so a newer server does not break parsing.
 */
export const visitorSchedulingErrorBodySchema = a.looseObject({
  error: a.string(),
  now: a.number(),
  audience: a.optional(a.string()),
  retryAfter: a.optional(a.number()),
  challenge: a.optional(
    a.object({
      challenge: a.string(),
      difficulty: a.number(),
      expires: a.number(),
    }),
  ),
  fields: a.optional(a.array(a.object({ field: a.string(), reason: a.string() }))),
  attemptsLeft: a.optional(a.number()),
  reason: a.optional(a.string()),
  status: a.optional(a.string()),
})
