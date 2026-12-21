import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorSchedulingBearerSchema } from "../visitorSchedulingBearerSchema.js"
import { visitorBookingTokenSchema } from "./visitorBookingSchemas.js"

/** Options for the token-only booking calls `visitorBookingManage`, `visitorBookingExport` and `visitorBookingErase` (`ManageRequest`). `lang` is the reply language. */
export const visitorBookingManageOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  token: visitorBookingTokenSchema,
  lang: a.optional(a.string()),
  bearer: visitorSchedulingBearerSchema,
})

export type VisitorBookingManageOptions = a.InferInput<typeof visitorBookingManageOptionsSchema>
