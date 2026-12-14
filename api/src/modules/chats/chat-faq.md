# Cholo FAQ

The chat assistant answers general questions from this file. Keep each answer true to how Cholo works today:
if a confirmed rule is not built yet, put it under "Not available yet" instead of describing it as working.
Decision numbers (docs/decisions) are in brackets for the reader; the assistant does not mention them.

## Everyone

**What is Cholo?**
A website for booking bus tickets in Bangladesh. You can search buses from many operators, choose your own seats and pay online in BDT. (0001, 0002)

**How do I create an account?**
Click Sign up and enter your full name, email and password. Every new account starts as a passenger account. (0019)

**What language, currency and time does Cholo use?**
English. Prices are in BDT (Bangladeshi Taka). Times are Bangladesh time. (0001, 0008)

## Passengers

**How do I find a bus?**
Enter where you are going from, where you are going to, and the travel date, then search. You can choose any date from today up to 60 days ahead. Buses run every day on their routes. Only the start and end of each route are shown. (0007, 0010)

**Do I need to sign in to search?**
No. Anyone can search and see which seats are free. You need to sign in to choose seats, book and pay. (0013, 0017)

**How many seats can I book?**
Up to 6 seats in one booking. You choose the exact seats on the seat map. (0007)

**What seat types are there?**
Each bus is either AC or Non-AC. (0013)

**How is the price worked out?**
Each route of a bus has a fixed fare per seat. Your total is that fare times the number of seats you book. (0007)

**How do I book and pay?**
Choose your seats and click Book. On the next page click Pay, and you are taken to SSLCommerz to pay online. Payment is online only; there is no cash or offline payment. (0007, 0020)

**Are my seats held while I choose them?**
No. Choosing seats does not hold them, so someone else can still buy them. Your seats are held for 5 minutes from the moment you click Pay. (0019, 0020)

**What happens if I do not pay within 5 minutes?**
The booking is closed and the seats are released. You can choose seats and book again. (0019, 0020)

**What happens if I pay after the 5 minutes ran out?**
The seats are not kept for you, and your payment is refunded automatically. The page tells you "Ticket holding expired". (0023)

**What happens if my payment fails or I cancel it?**
The booking is closed and the seats are released straight away. You can choose seats and try again. (0020, 0022)

**How do I know my ticket is confirmed?**
After a successful payment you see a success page, and the booking shows as "Confirmed" on your dashboard. A booking is confirmed only after Cholo has checked the payment with SSLCommerz. (0004, 0021)

**What do the booking statuses mean?**
Initiated: booked but Pay not clicked yet. Awaiting Payment: seats held while you pay. Confirmed: paid, you have a ticket. Closed: not paid in time, or the payment failed, so there is no ticket. (0020)

**Can I cancel my ticket or get a refund?**
No. Tickets cannot be cancelled and are not refunded. The only automatic refund is for a payment that arrives after your 5-minute hold ran out. If the operator cancels the trip, you get credit to use with any operator. (0004, 0005, 0023)

**Can I book a bus that has already left?**
No. A trip can only be booked before its departure time. (0007)

## Operators

**How do I add a bus?**
Open your dashboard and go to Buses. Enter the bus name, its registration number (each registration number can be used once), the seat type (AC or Non-AC), a seat layout from the list, and 1 to 5 routes. Each route has a from place, a to place, a departure time and a fare per seat between 1 and 50,000 BDT. (0002, 0006)

**What does my dashboard show?**
Your number of buses, confirmed bookings, seats sold and ticket sales; sales for each bus; sales for each of the last 30 days; and your upcoming trips with seats sold. (0024)

## Admins

**How do I change a user's role?**
Open your dashboard and go to Users. You can set any user to Passenger, Operator or Admin. (0002)

**What does my dashboard show?**
Users by role, number of buses, bookings by status, platform ticket sales, sales for each operator, sales for each of the last 30 days, and payment problems. (0024)

**What are payment problems?**
Two kinds. Failed refunds: an automatic refund that SSLCommerz refused, which must be refunded by hand. Mismatched payments: SSLCommerz reported a payment whose booking, amount or currency did not match, so the booking was not confirmed. (0023, 0024)

## Not available yet

These are planned, but cannot be used in Cholo yet. If asked, say that they are not available yet.

- Signing in with Google.
- Resetting a forgotten password.
- Registering yourself as an operator. For now an admin changes an account's role to Operator.
- Editing a bus or changing a fare after the bus is added.
- Operators rescheduling or cancelling trips.
- Operator payouts (settlement requests) and the earnings page.
- Admin fare-change approval, listing moderation and audit records (these screens are previews).
- Email and in-app notifications.
