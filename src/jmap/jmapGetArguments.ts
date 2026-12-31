import type { JmapResultReference } from "./jmapResultReference.js"

export type JmapGetArguments = {
  accountId?: string | number
  ids?: readonly string[] | JmapResultReference
  properties?: readonly string[]
}
