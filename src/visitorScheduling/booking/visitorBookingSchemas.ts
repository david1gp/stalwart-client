import * as a from "valibot"

export const visitorBookingTokenSchema = a.pipe(a.string(), a.minLength(1))

export const visitorBookingSecondsSchema = a.pipe(a.number(), a.integer())

export const visitorBookingDurationSchema = a.pipe(a.number(), a.integer(), a.minValue(1))

export const visitorBookingResourceSchema = a.optional(a.pipe(a.number(), a.integer(), a.minValue(0)))
