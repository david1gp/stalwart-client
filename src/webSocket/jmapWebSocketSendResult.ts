export type JmapWebSocketSendResult = {
  methodResponses: readonly (readonly [string, Record<string, unknown>, string])[]
  sessionState: string
}
