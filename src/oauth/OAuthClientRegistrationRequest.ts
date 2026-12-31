export interface OAuthClientRegistrationRequest {
  redirect_uris: string[]
  scope?: string
  response_types?: string[]
  grant_types?: string[]
  client_name?: string
  contacts?: string[]
  logo_uri?: string
  token_endpoint_auth_method?: "client_secret_post" | "client_secret_basic" | "none"
  [field: string]: unknown
}
