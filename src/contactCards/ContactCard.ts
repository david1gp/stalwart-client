export type ContactCard = {
  "@type"?: string
  uid?: string
  addressBookIds?: Record<string, boolean>
  metadata?: Record<string, unknown>
  privateMetadata?: Record<string, unknown>
  [property: string]: unknown
}
