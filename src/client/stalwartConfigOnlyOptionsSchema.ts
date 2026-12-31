import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const stalwartConfigOnlyOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
})
