import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const eventSourceListenOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  types: a.optional(a.string()),
  closeafter: a.optional(a.picklist(["state", "no"])),
  ping: a.optional(a.pipe(a.number(), a.integer(), a.minValue(0))),
  signal: a.optional(a.custom<AbortSignal>((value) => value instanceof AbortSignal, "AbortSignal expected")),
})

export type EventSourceListenOptions = a.InferInput<typeof eventSourceListenOptionsSchema>
