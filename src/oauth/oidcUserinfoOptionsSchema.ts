import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const oidcUserinfoOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
})

export type OidcUserinfoOptions = a.InferInput<typeof oidcUserinfoOptionsSchema>
