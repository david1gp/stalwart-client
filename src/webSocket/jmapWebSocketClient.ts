import type { Result } from "#result"
import type { JmapStateChange } from "../eventSource/jmapStateChangeSchema.js"
import type { JmapWebSocketSend } from "./jmapWebSocketSend.js"
import type { JmapWebSocketSendResult } from "./jmapWebSocketSendResult.js"

export type JmapWebSocketClient = {
  send: (request: JmapWebSocketSend) => Promise<Result<JmapWebSocketSendResult>>
  pushEnable: (dataTypes?: string[]) => Result<void>
  pushDisable: () => Result<void>
  onStateChange: (listener: (change: JmapStateChange) => void) => () => void
  close: () => void
}
