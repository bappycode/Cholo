export function formatBdt(amount: number) {
  return `BDT ${amount.toLocaleString("en-US")}`
}

// "21:30" -> "9:30 PM". Departure times are Bangladesh time.
export function formatTime(time: string) {
  const [hours, minutes] = time.split(":").map(Number)
  const period = hours >= 12 ? "PM" : "AM"

  return `${hours % 12 || 12}:${String(minutes).padStart(2, "0")} ${period}`
}

// "2026-12-06" -> "6 Dec 2026"
export function formatDate(date: string) {
  return new Date(`${date}T00:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  })
}

// An ISO timestamp as a Bangladesh time such as "9:30 PM".
export function formatClockTime(isoTimestamp: string) {
  return new Date(isoTimestamp).toLocaleTimeString("en-US", {
    hour: "numeric",
    minute: "2-digit",
    timeZone: "Asia/Dhaka",
  })
}
