import type { JmapCapabilityResolver } from "./jmapCapabilityResolver.js"
import type { JmapClientConfig } from "./jmapClientConfigSchema.js"
import type { JmapSession } from "./jmapSession.js"

export type JmapCall = {
  methodName: string
  arguments: Record<string, unknown>
  callId?: string
}

export type JmapRequestOptions = {
  config: JmapClientConfig
  calls: readonly JmapCall[]
  createdIds?: Record<string, string | number>
  capabilityResolvers?: readonly JmapCapabilityResolver[]
  using?: readonly string[]
  session?: JmapSession
}
