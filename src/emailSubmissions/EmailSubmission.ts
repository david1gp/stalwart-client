import type { EmailAddress } from "../emails/EmailAddress.js"

export type EmailSubmission = {
  id: string
  identityId?: string
  emailId?: string
  threadId?: string
  envelope?: {
    mailFrom?: EmailAddress
    rcptTo?: readonly EmailAddress[]
  }
  sendAt?: string
  undoStatus?: string
  deliveryStatus?: Record<string, string>
  dsnBlobIds?: readonly string[]
  mdnBlobIds?: readonly string[]
}
