export const SEAT_TYPES = ["AC", "Non-AC"] as const
export type SeatType = (typeof SEAT_TYPES)[number]

// Keep these in step with LIMITS in the API.
export const busLimits = {
  name: { min: 2, max: 60 },
  registrationNumber: { min: 4, max: 30 },
  routes: { min: 1, max: 5 },
  place: { min: 2, max: 40 },
  fareBdt: { min: 1, max: 50000 },
} as const
