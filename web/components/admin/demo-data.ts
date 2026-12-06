// Sample data for the admin screens. It is replaced by real data when the API is connected.

export type ListingStatus = "Listed" | "Hidden" | "Removed"

export type Listing = {
  id: string
  route: string
  busType: string
  operator: string
  status: ListingStatus
  hasActiveBookings: boolean
}

export type FareChange = {
  id: string
  operator: string
  route: string
  currentFare: number
  requestedFare: number
  requestedOn: string
}

export type AuditEntry = {
  id: string
  when: string
  admin: string
  action: string
  target: string
}

export const listings: Listing[] = [
  { id: "ls-1", route: "Dhaka → Khulna", busType: "AC Business", operator: "Karnaphuli Coach", status: "Listed", hasActiveBookings: true },
  { id: "ls-2", route: "Dhaka → Sylhet", busType: "Non-AC", operator: "Karnaphuli Coach", status: "Listed", hasActiveBookings: false },
  { id: "ls-3", route: "Khulna → Dhaka", busType: "AC Sleeper", operator: "Teesta Transport", status: "Listed", hasActiveBookings: false },
  { id: "ls-4", route: "Dhaka → Rajshahi", busType: "AC Business", operator: "Teesta Transport", status: "Hidden", hasActiveBookings: false },
  { id: "ls-5", route: "Chattogram → Dhaka", busType: "Non-AC", operator: "Karnaphuli Coach", status: "Removed", hasActiveBookings: false },
]

export const fareChanges: FareChange[] = [
  { id: "fc-1", operator: "Karnaphuli Coach", route: "Dhaka → Sylhet", currentFare: 900, requestedFare: 1000, requestedOn: "3 Dec 2026" },
  { id: "fc-2", operator: "Teesta Transport", route: "Khulna → Dhaka", currentFare: 1400, requestedFare: 1300, requestedOn: "2 Dec 2026" },
  { id: "fc-3", operator: "Teesta Transport", route: "Dhaka → Rajshahi", currentFare: 1100, requestedFare: 1250, requestedOn: "1 Dec 2026" },
]

export const auditEntries: AuditEntry[] = [
  { id: "au-1", when: "3 Dec 2026, 4:12 PM", admin: "Admin User", action: "Changed role to Operator", target: "Tanvir Islam" },
  { id: "au-2", when: "2 Dec 2026, 11:40 AM", admin: "Admin User", action: "Approved fare change", target: "Karnaphuli Coach · Dhaka → Khulna" },
  { id: "au-3", when: "1 Dec 2026, 6:05 PM", admin: "Admin User", action: "Hid listing", target: "Teesta Transport · Dhaka → Rajshahi" },
  { id: "au-4", when: "30 Nov 2026, 2:30 PM", admin: "Admin User", action: "Changed role to Passenger", target: "Shapla Begum" },
  { id: "au-5", when: "28 Nov 2026, 10:15 AM", admin: "Admin User", action: "Removed listing", target: "Karnaphuli Coach · Chattogram → Dhaka" },
  { id: "au-6", when: "20 Nov 2026, 9:50 AM", admin: "Admin User", action: "Changed role to Operator", target: "Mizanur Rahman" },
]

export const fareChangesWaiting = fareChanges.length
