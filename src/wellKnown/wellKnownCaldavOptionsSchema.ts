import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const wellKnownCaldavOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
})

export type WellKnownCaldavOptions = a.InferInput<typeof wellKnownCaldavOptionsSchema>
