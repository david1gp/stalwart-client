import * as a from "valibot"

export const jmapStateChangeSchema = a.object({
  changed: a.record(a.string(), a.record(a.string(), a.string())),
})

export type JmapStateChange = a.InferInput<typeof jmapStateChangeSchema>
