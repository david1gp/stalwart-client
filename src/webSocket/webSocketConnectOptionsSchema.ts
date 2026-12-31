import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const webSocketConnectOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
})

export type WebSocketConnectOptions = a.InferInput<typeof webSocketConnectOptionsSchema>
