import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const wellKnownJmapOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
})

export type WellKnownJmapOptions = a.InferInput<typeof wellKnownJmapOptionsSchema>
