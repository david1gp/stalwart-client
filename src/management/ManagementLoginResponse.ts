export type ManagementLoginResponse =
  | { type: "authenticated"; location: string }
  | { type: "redirect"; location: string }
  | { type: "invalid"; error: string; description?: string }
  | { type: "verified" }
  | { type: "denied" }
  | { type: "mfaRequired" }
  | { type: "consentRequired"; token: string }
  | { type: "expired" }
  | { type: "failure" }
  | { type: "passkeyOptions"; challenge: string; rpId: string; timeout: number }
  | { type: "passkeyUnknown" }
