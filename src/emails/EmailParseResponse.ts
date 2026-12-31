import type { Email } from "./Email.js"

export type EmailParseResponse = {
  accountId?: string | number
  parsed?: Record<string, Email>
  notParsable?: readonly string[]
}
