import * as a from "valibot"
import { stalwartClientConfigSchema } from "../client/stalwartClientConfigSchema.js"

export const contactFormSubmitOptionsSchema = a.object({
  config: stalwartClientConfigSchema,
  form: a.pipe(a.string(), a.minLength(1)),
  fields: a.record(a.string(), a.string()),
})

export type ContactFormSubmitOptions = a.InferInput<typeof contactFormSubmitOptionsSchema>
