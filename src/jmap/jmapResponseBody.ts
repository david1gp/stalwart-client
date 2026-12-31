import type { JmapMethodResponse } from "./jmapMethodResponse.js"

export type JmapResponseBody = {
  methodResponses: readonly JmapMethodResponse[]
  sessionState: string | number
  createdIds?: Record<string, string | number>
}
