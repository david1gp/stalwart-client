import { jmapCapabilities } from "./jmapCapabilities.js"

export type JmapMetadataRoot = "metadata" | "privateMetadata"

export type JmapMetadataTextMatch = {
  path: string
  value: string
}

export type JmapMetadataFilter = {
  metadataExists?: string
  privateMetadataExists?: string
  metadataTextContains?: JmapMetadataTextMatch
  privateMetadataTextContains?: JmapMetadataTextMatch
  metadataTextEquals?: JmapMetadataTextMatch
  privateMetadataTextEquals?: JmapMetadataTextMatch
}

export type JmapDataTypeMetadataInfo = {
  namespaces: readonly string[]
  supportsVendorNamespaces: boolean
  supportsPrivate: boolean
  maxDepth?: number
}

export type JmapMetadataCapabilities = {
  dataTypes: Record<string, JmapDataTypeMetadataInfo>
}

export function jmapMetadataUsing(using: readonly string[] = []): string[] {
  return using.includes(jmapCapabilities.metadata) ? [...using] : [...using, jmapCapabilities.metadata]
}
