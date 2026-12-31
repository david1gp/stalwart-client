import type { Result } from "#result"
import type { StalwartClientConfig } from "../client/stalwartClientConfigSchema.js"
import { jmapAccountIdForCapability } from "../jmap/jmapAccountIdForCapability.js"
import type { JmapSession } from "../jmap/jmapSession.js"

export function shareNotificationAccountIdResolve(options: {
  config: StalwartClientConfig
  accountId?: string
  session?: JmapSession
}): Promise<Result<{ accountId: string; session?: JmapSession }>> {
  return jmapAccountIdForCapability({ ...options, capability: "urn:ietf:params:jmap:principals" })
}
