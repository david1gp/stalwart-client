import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

/**
 * Options for `publicBrandGet`. The endpoint is anonymous. `domain` picks the host
 * whose brand is returned (default: the request `Host`), `lang` overrides
 * `Accept-Language`, and `rsvp` is the opaque RSVP token from an invitation link (a
 * valid token selects the brand of the invited account; an invalid one falls back to
 * the host brand).
 */
export const publicBrandGetOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  domain: a.optional(a.pipe(a.string(), a.minLength(1))),
  lang: a.optional(a.pipe(a.string(), a.minLength(1))),
  rsvp: a.optional(a.pipe(a.string(), a.minLength(1))),
})

export type PublicBrandGetOptions = a.InferInput<typeof publicBrandGetOptionsSchema>
