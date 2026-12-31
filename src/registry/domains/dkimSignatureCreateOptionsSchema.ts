import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { dkimSignatureAlgorithms } from "./dkimSignatureAlgorithms.js"

export const dkimSignatureCreateOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  domainId: a.string(),
  selector: a.pipe(a.string(), a.minLength(1)),
  privateKey: a.pipe(a.string(), a.minLength(1)),
  algorithm: a.optional(a.picklist(dkimSignatureAlgorithms), "Dkim1Ed25519Sha256"),
  flags: a.optional(a.record(a.string(), a.boolean())),
  report: a.optional(a.boolean()),
})

export type DkimSignatureCreateOptions = a.InferInput<typeof dkimSignatureCreateOptionsSchema>
