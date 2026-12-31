import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const wellKnownAcmeChallengeOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  token: a.pipe(a.string(), a.minLength(1)),
})

export type WellKnownAcmeChallengeOptions = a.InferInput<typeof wellKnownAcmeChallengeOptionsSchema>
