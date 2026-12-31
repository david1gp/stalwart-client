import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const publicBrandGetOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  domain: a.optional(a.pipe(a.string(), a.minLength(1))),
  lang: a.optional(a.pipe(a.string(), a.minLength(1))),
  rsvp: a.optional(a.pipe(a.string(), a.minLength(1))),
})

export type PublicBrandGetOptions = a.InferInput<typeof publicBrandGetOptionsSchema>
