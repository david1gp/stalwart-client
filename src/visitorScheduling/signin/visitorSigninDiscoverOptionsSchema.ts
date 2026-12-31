import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"

export const visitorSigninDiscoverOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  email: a.pipe(a.string(), a.minLength(1)),
})

export type VisitorSigninDiscoverOptions = a.InferInput<typeof visitorSigninDiscoverOptionsSchema>
