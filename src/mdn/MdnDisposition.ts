export type MdnDisposition = {
  actionMode: "manual-action" | "automatic-action"
  sendingMode: "mdn-sent-manually" | "mdn-sent-automatically"
  type: "deleted" | "dispatched" | "displayed" | "processed"
}
