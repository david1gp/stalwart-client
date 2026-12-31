import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const wellKnownUserAgentConfigOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
})

export type WellKnownUserAgentConfigOptions = a.InferInput<typeof wellKnownUserAgentConfigOptionsSchema>
