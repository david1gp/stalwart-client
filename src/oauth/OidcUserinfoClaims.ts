export interface OidcUserinfoClaims {
  sub?: string
  name?: string
  preferred_username?: string
  email?: string
  email_verified?: boolean
  [claim: string]: unknown
}
