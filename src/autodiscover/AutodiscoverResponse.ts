export interface AutodiscoverAccountProtocol {
  type: string
  server: string
  port: number
  loginName: string
  ssl: string
}

export interface AutodiscoverResponse {
  displayName: string
  emailAddress: string
  deploymentId: string
  accountType: string
  action: string
  protocols: AutodiscoverAccountProtocol[]
}
