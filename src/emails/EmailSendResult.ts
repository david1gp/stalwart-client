import type { EmailSubmission } from "../emailSubmissions/EmailSubmission.js"
import type { JmapSetResponse } from "../jmap/jmapSetResponse.js"
import type { Email } from "./Email.js"

/** `emailSend` result: the created Email and the created EmailSubmission, keyed by server ids. */
export type EmailSendResult = {
  email: JmapSetResponse<Email>
  submission: JmapSetResponse<EmailSubmission>
}
