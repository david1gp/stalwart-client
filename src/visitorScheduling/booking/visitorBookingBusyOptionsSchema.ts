import * as a from "valibot"
import { stalwartClientConfigSchema } from "../../client/stalwartClientConfigSchema.js"
import { visitorBookingSecondsSchema } from "./visitorBookingSchemas.js"

/**
 * Options for `visitorBookingBusy`. `from`/`to` are Unix seconds. Requires a signed-in visitor: `bearer` is the
 * visitor's access token and is mandatory (the server answers `signInRequired` without it).
 */
export const visitorBookingBusyOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  from: visitorBookingSecondsSchema,
  to: visitorBookingSecondsSchema,
  bearer: a.pipe(a.string(), a.minLength(1)),
})

export type VisitorBookingBusyOptions = a.InferInput<typeof visitorBookingBusyOptionsSchema>
