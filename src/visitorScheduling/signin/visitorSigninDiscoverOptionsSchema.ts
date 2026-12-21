import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"

/**
 * Options for `visitorSigninDiscover` (`DiscoverRequest`). `email` decides which sign-in provider the email's domain
 * uses. Anonymous; the server answers `notAvailable` (404) when the domain has no supported sign-in.
 */
export const visitorSigninDiscoverOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  email: a.pipe(a.string(), a.minLength(1)),
})

export type VisitorSigninDiscoverOptions = a.InferInput<typeof visitorSigninDiscoverOptionsSchema>
