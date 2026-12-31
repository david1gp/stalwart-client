export interface UserAgentConfig {
  protocols?: {
    jmap?: { url?: string }
    imap?: { host?: string }
    pop3?: { host?: string }
    smtp?: { host?: string }
    caldav?: { url?: string }
    carddav?: { url?: string }
    webdav?: { url?: string }
    managesieve?: { host?: string }
  }
  authentication?: {
    oauthPublic?: { issuer?: string }
    password?: boolean
  }
  info?: {
    provider?: { name?: string }
  }
}
