import type { EmailSubmission } from "../emailSubmissions/EmailSubmission.js"
import type { JmapSetResponse } from "../jmap/jmapSetResponse.js"
import type { Email } from "./Email.js"

export type EmailSendResult = {
  email: JmapSetResponse<Email>
  submission: JmapSetResponse<EmailSubmission>
}
