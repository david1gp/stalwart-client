export type ManagementClientInfoResponse =
  | {
      name?: string | null
      logo?: string | null
      clientHost?: string | null
      redirectHost?: string | null
      scopes: string[]
      verified: boolean
      consentRequired: boolean
    }
  | {
      error: string
      description?: string
      redirect: boolean
      location?: string
    }
