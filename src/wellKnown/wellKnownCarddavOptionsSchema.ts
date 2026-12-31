import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const wellKnownCarddavOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
})

export type WellKnownCarddavOptions = a.InferInput<typeof wellKnownCarddavOptionsSchema>
