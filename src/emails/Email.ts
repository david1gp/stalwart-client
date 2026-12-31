import type { EmailAddress } from "./EmailAddress.js"

export type Email = {
  id: string
  blobId?: string
  threadId?: string
  mailboxIds?: Record<string, boolean>
  keywords?: Record<string, boolean>
  size?: number
  receivedAt?: string
  messageId?: readonly string[]
  inReplyTo?: readonly string[]
  references?: readonly string[]
  sender?: readonly EmailAddress[]
  from?: readonly EmailAddress[]
  to?: readonly EmailAddress[]
  cc?: readonly EmailAddress[]
  bcc?: readonly EmailAddress[]
  replyTo?: readonly EmailAddress[]
  subject?: string
  sentAt?: string
  hasAttachment?: boolean
  preview?: string
  bodyStructure?: unknown
  bodyValues?: Record<string, { value?: string; isEncodingProblem?: boolean; isTruncated?: boolean }>
  textBody?: readonly unknown[]
  htmlBody?: readonly unknown[]
  attachments?: readonly unknown[]
  metadata?: Record<string, unknown>
  privateMetadata?: Record<string, unknown>
}
