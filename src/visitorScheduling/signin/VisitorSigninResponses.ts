/**
 * `POST /api/signin/discover` reply (`DiscoverReply`, tagged by `provider`). `local`: sign in on this server.
 * `external`: sign in with the external OpenID Connect issuer; `resource` is set for the Pages client.
 */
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

/** `POST /api/signin/token` reply (`TokenReply`): the access token to send as `Authorization: Bearer`. */
export type VisitorSigninTokenResponse = {
  now: number
  accessToken: string
  expiresIn: number | null
}
