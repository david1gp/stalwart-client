import type { JmapStateChange } from "./jmapStateChangeSchema.js"

export type EventSourceSubscription = {
  stateChanges: AsyncIterable<JmapStateChange>
  close: () => void
}
