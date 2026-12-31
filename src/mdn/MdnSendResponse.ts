import type { JmapSetError } from "../jmap/jmapSetError.js"
import type { Mdn } from "./Mdn.js"

export type MdnSendResponse = {
  accountId: string | number
  sent?: Record<string, Mdn>
  notSent?: Record<string, JmapSetError>
}
