export type VisitorSigninDiscoverResponse = {
  now: number
} & (
  | { provider: "local"; issuer: string }
  | {
      provider: "external"
      issuer: string
      authorizationEndpoint: string
      scope: string
      resource: string | null
    }
)

export type VisitorSigninTokenResponse = {
  now: number
  accessToken: string
  expiresIn: number | null
}
