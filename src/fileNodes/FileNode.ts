export type FileNode = {
  id: string
  parentId?: string | null
  blobId?: string | null
  size?: number
  name?: string
  "@type"?: "File" | "Directory" | "SymLink"
  mediaType?: string | null
  target?: string | null
  created?: string
  modified?: string
  accessed?: string
  changed?: string
  executable?: boolean
  role?: string | null
  myRights?: Record<string, boolean>
  shareWith?: Record<string, Record<string, boolean>>
  isSubscribed?: boolean
  metadata?: Record<string, unknown>
  privateMetadata?: Record<string, unknown>
}
