import * as a from "valibot"

/** Opaque link token (manage, verify, resend, reschedule, cancel, prefs, export, erase). Non-empty. */
export const visitorBookingTokenSchema = a.pipe(a.string(), a.minLength(1))

/** Unix seconds (`from`, `to`, `start`). */
export const visitorBookingSecondsSchema = a.pipe(a.number(), a.integer())

/** Booking length in seconds, a positive whole number (`duration`, `u64` on the server). */
export const visitorBookingDurationSchema = a.pipe(a.number(), a.integer(), a.minValue(1))

/** Index into the page's `resources` (`ResourceView.id`). */
export const visitorBookingResourceSchema = a.optional(a.pipe(a.number(), a.integer(), a.minValue(0)))
