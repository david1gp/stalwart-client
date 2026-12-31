export type JmapWebSocketSend = {
  methodName: string
  arguments?: Record<string, unknown>
  callId?: string
}
