import * as a from "valibot"

export const visitorSchedulingBearerSchema = a.optional(a.pipe(a.string(), a.minLength(1)))
