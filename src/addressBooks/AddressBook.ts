export type AddressBook = {
  id: string
  name?: string
  description?: string | null
  sortOrder?: number
  isDefault?: boolean
  isSubscribed?: boolean
  shareWith?: Record<string, Record<string, boolean>>
  myRights?: Record<string, boolean>
  metadata?: Record<string, unknown>
  privateMetadata?: Record<string, unknown>
}
