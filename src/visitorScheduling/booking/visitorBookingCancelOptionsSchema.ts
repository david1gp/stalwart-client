import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorSchedulingBearerSchema } from "../visitorSchedulingBearerSchema.js"
import { visitorBookingTokenSchema } from "./visitorBookingSchemas.js"

export const visitorBookingCancelOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  token: visitorBookingTokenSchema,
  reason: a.optional(a.picklist(["notNeeded", "other", "scheduleConflict", "wentElsewhere"])),
  message: a.optional(a.string()),
  bearer: visitorSchedulingBearerSchema,
})

export type VisitorBookingCancelOptions = a.InferInput<typeof visitorBookingCancelOptionsSchema>
