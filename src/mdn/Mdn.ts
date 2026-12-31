import type { MdnDisposition } from "./MdnDisposition.js"

export type Mdn = {
  forEmailId?: string
  subject?: string
  textBody?: string
  includeOriginalMessage?: boolean
  reportingUA?: string
  disposition?: MdnDisposition
  mdnGateway?: string
  originalRecipient?: string
  finalRecipient?: string
  originalMessageId?: string
  error?: readonly string[]
  extensionFields?: Record<string, string>
}
