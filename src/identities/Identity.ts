import type { EmailAddress } from "../emails/EmailAddress.js"

export type Identity = {
  id: string
  name?: string
  email?: string
  replyTo?: readonly EmailAddress[]
  bcc?: readonly EmailAddress[]
  textSignature?: string
  htmlSignature?: string
  mayDelete?: boolean
}
