import * as a from "valibot"
import { jmapClientConfigSchema } from "./jmapClientConfigSchema.js"

export const coreEchoOptionsSchema = a.object({
  config: jmapClientConfigSchema,
  args: a.optional(a.record(a.string(), a.unknown())),
})

export type CoreEchoOptions = a.InferInput<typeof coreEchoOptionsSchema>
