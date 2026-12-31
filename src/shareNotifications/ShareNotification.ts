export type ShareNotification = {
  id: string
  created?: string
  changedBy?: {
    name?: string
    email?: string
    principalId?: string
  }
  objectType?: string
  objectAccountId?: string
  objectId?: string
  oldRights?: Record<string, boolean>
  newRights?: Record<string, boolean>
  name?: string
}
