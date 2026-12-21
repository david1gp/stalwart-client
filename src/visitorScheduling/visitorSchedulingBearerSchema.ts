import * as a from "valibot"

/** Optional access token of a signed-in visitor, sent as `Authorization: Bearer …`. Never the admin token. */
export const visitorSchedulingBearerSchema = a.optional(a.pipe(a.string(), a.minLength(1)))
