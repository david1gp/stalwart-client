export interface OAuthPkcePair {
  verifier: string
  challenge: string
  method: "S256"
}
