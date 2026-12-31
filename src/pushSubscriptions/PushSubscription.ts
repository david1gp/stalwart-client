export type PushSubscription = {
  id: string
  deviceClientId?: string | null
  url?: string
  keys?: {
    p256dh?: string
    auth?: string
  } | null
  verificationCode?: string | null
  expires?: string | null
  types?: readonly string[] | null
  [property: string]: unknown
}
