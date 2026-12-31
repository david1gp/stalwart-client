import type { JmapCapabilityResolver } from "../jmap/jmapCapabilityResolver.js"

export const STALWART_CAPABILITY = "urn:stalwart:jmap"

export const stalwartCapabilityResolver: JmapCapabilityResolver = (methodName) => {
  if (methodName.startsWith("x:")) return [STALWART_CAPABILITY]
  return undefined
}
