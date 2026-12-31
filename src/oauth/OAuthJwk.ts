export interface OAuthJwk {
  kty?: string
  use?: string
  alg?: string
  kid?: string
  [parameter: string]: unknown
}
