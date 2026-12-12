/**
 * A `ShareNotification` object (capability `urn:ietf:params:jmap:principals`;
 * properties in `crates/jmap-proto/src/object/share_notification.rs`).
 * Notifications are read-only: `ShareNotification/set` only supports `destroy`
 * (acknowledge); create/update always fail with `forbidden`
 * (`crates/jmap/src/share_notification/set.rs`).
 *
 * Since Stalwart v1.2.4 the top-level `name` is the shared object's name (a string,
 * never `null` when requested). The name of the account that changed the share is
 * `changedBy.name`. Before v1.2.4 a requested top-level `name` came back as `null`.
 */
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
  /** Name of the shared object (calendar, address book, file or similar). */
  name?: string
}
