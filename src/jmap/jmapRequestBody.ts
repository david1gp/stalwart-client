import type { JmapInvocation } from "./jmapInvocation.js"

export type JmapRequest = {
  using: readonly string[]
  methodCalls: readonly JmapInvocation[]
  createdIds?: Record<string, string | number>
}
