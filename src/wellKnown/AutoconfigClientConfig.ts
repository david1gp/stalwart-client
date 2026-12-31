export interface AutoconfigServer {
  type: string
  hostname: string
  port: number
  socketType: string
  username: string
  authentication: string
}

export interface AutoconfigService {
  type: string
  username: string
  authentication: string
  serverUrl: string
}

export interface AutoconfigClientConfig {
  domain: string
  displayName: string
  displayShortName: string
  incomingServers: AutoconfigServer[]
  outgoingServers: AutoconfigServer[]
  addressBook?: AutoconfigService
  calendar?: AutoconfigService
  fileShare?: AutoconfigService
  clientConfigUpdateUrl?: string
}
