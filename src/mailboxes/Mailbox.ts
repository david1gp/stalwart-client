export type Mailbox = {
  id: string
  name?: string
  parentId?: string | null
  role?: string | null
  sortOrder?: number
  totalEmails?: number
  unreadEmails?: number
  totalThreads?: number
  unreadThreads?: number
  myRights?: {
    mayReadItems?: boolean
    mayAddItems?: boolean
    mayRemoveItems?: boolean
    maySetSeen?: boolean
    maySetKeywords?: boolean
    mayCreateChild?: boolean
    mayRename?: boolean
    maySubmit?: boolean
    mayDelete?: boolean
    mayShare?: boolean
    maySetMetadata?: boolean
  }
  isSubscribed?: boolean
  metadata?: Record<string, unknown>
  privateMetadata?: Record<string, unknown>
}
