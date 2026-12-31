export type SieveScript = {
  id: string
  name?: string
  blobId?: string
  isActive?: boolean
  metadata?: Record<string, unknown>
  privateMetadata?: Record<string, unknown>
}
