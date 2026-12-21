import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorSchedulingBearerSchema } from "../visitorSchedulingBearerSchema.js"
import { visitorPollPathSchema, visitorPollTokenSchema } from "./visitorPollSchemas.js"

/**
 * Options for `visitorPollGet` (`GetRequest`). `path` addresses the poll. `token` is the caller's edit link token,
 * if they have one. `lang` picks the reply language. `bearer` identifies a signed-in visitor (never the admin token).
 */
export const visitorPollGetOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  path: visitorPollPathSchema,
  token: a.optional(visitorPollTokenSchema),
  lang: a.optional(a.string()),
  bearer: visitorSchedulingBearerSchema,
})

export type VisitorPollGetOptions = a.InferInput<typeof visitorPollGetOptionsSchema>
