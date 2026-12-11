# What to Learn — Cholo Payments

A reading list for the SSLCommerz payment code. Each topic says **what it is**, **where it is in Cholo**, and **what to look up**. Read them in order; each one builds on the one before.

Files you will keep opening:

| File | What it does |
| --- | --- |
| `api/src/modules/payment/payment.routes.ts` | The four payment URLs: `/init`, `/success`, `/failed`, `/ipn` |
| `api/src/modules/payment/payment.controller.ts` | What each URL does with the request |
| `api/src/modules/payment/payment.service.ts` | Talking to SSLCommerz: start, validate, refund, check a failure |
| `api/src/modules/payment/payment.model.ts` | The shape of a record in the `payments` collection |
| `api/src/modules/bookings/booking.service.ts` | `confirmBooking`: turns a paid booking into Confirmed |
| `web/components/bookings/pay-button.tsx` | The Pay button in the web app |

---

## 1. How an online payment moves (the big picture)

**What it is.** Your app never sees the customer's card or bKash PIN. It sends the customer to SSLCommerz, and SSLCommerz sends them back.

```
Customer clicks Pay
  → web app  → POST /payments/init        (our API asks SSLCommerz for a payment page)
  → browser goes to the SSLCommerz page    (customer pays there)
  → SSLCommerz sends the browser back to:
        POST /payments/success   paid
        POST /payments/failed    failed or cancelled
  → and, separately, SSLCommerz's server calls:
        POST /payments/ipn       (see topic 4)
```

**In Cholo.** `createPaymentSession` in `payment.service.ts` sends SSLCommerz the amount, `tran_id` (our booking id) and the four URLs. SSLCommerz answers with `GatewayPageURL`, and the Pay button sends the browser there.

**Look up.** "SSLCommerz integration process", "payment gateway redirect flow".

## 2. Why the success page is not proof of payment

**What it is.** `/payments/success` is a public URL. Anyone can send it a POST, from a browser or from a terminal:

```
curl -X POST http://localhost:5000/api/v1/payments/success -d "tran_id=<booking id>&val_id=fake&status=VALID"
```

If the API believed the `status=VALID` in that form, anyone could get seats for free. Before decision 0021 it did believe it.

**In Cholo.** The API never trusts the form. It takes only `tran_id` and `val_id` from it and asks SSLCommerz itself (topic 3).

**Look up.** "never trust client input", "payment callback forgery".

## 3. Order Validation API (`sslcz.validate`)

**What it is.** After a payment, SSLCommerz gives it an id called `val_id`. Your server sends that `val_id` (with your store id and password) to SSLCommerz and gets the real details back. Because your server makes this call itself, nobody can fake the answer.

**In Cholo.** `validatePayment` in `payment.service.ts`, written like the SSLCommerz docs example:

```ts
const data = { val_id };
const sslcz = new SSLCommerzPayment(store_id, store_passwd, is_live);
sslcz.validate(data).then(data => { /* check data */ });
```

The four checks on the answer:

| Check | Why |
| --- | --- |
| `status` is `VALID` or `VALIDATED` | SSLCommerz says the money was paid. `VALIDATED` means "already checked once before", which happens because the IPN and the browser both ask. Anything else (`INVALID_TRANSACTION`, ...) is rejected. |
| `tran_id` equals our booking id | A real payment for a *different*, cheaper booking cannot be reused for this one. |
| `currency_amount × 100` equals `totalChargedPaisa` | The full price was paid. SSLCommerz uses taka (`1400.00`); Cholo stores paisa (`140000`) so money is always a whole number. |
| `currency_type` is `BDT` | The amount is in taka. |

Every answer is saved in the `payments` collection (`insertOne`), accepted or not, so you can always look back at what SSLCommerz said.

**Look up.** SSLCommerz docs, "Order Validation API" (https://developer.sslcommerz.com/doc/v4/#order-validation-api). Read the list of response fields.

## 4. IPN (Instant Payment Notification)

**What it is.** A second message about the same payment, sent by **SSLCommerz's server directly to your server**. No browser is involved. It exists because the browser return can be lost: the customer closes the tab, loses internet, or their phone dies right after paying. Without the IPN they would have paid with no booking.

**In Cholo.** `POST /payments/ipn` → `paymentIpn` in `payment.controller.ts`. It does exactly what `/success` does (the shared `confirmPaidBooking`), but answers with JSON instead of a redirect, because there is no browser to redirect. `ipn_url` is sent to SSLCommerz in `createPaymentSession`.

Things to understand:

- **It must be a public URL.** SSLCommerz's server is on the internet; it cannot reach `localhost:5000` on your laptop. On your machine the IPN never arrives; it starts working once the API is deployed. You can also set the IPN URL in the SSLCommerz merchant panel.
- **Testing it locally:** you can pretend to be SSLCommerz by sending the POST yourself (like the `curl` in topic 2), or use a "tunnel" tool that gives your laptop a temporary public URL. Choosing a tunnel tool is a new tool and needs approval.
- **Status codes:** answer `200` when you handled it, `500` when your server broke so SSLCommerz may try again. Whether and how often SSLCommerz retries is not documented (`Unverified`).
- Failed and cancelled payments also send an IPN (`status` is not `VALID`); Cholo just acknowledges those.

**Look up.** "webhook", "server-to-server callback", "SSLCommerz IPN".

## 5. Race conditions and idempotency (the hardest topic)

**What it is.** The IPN and the browser return often arrive **at the same moment**, so the same booking is confirmed twice, in parallel.

- **Idempotent** means doing it twice has the same effect as doing it once.
- A **race condition** is a bug that only happens when two things run at the same time.

**The bug Cholo had.** The old `confirmBooking`: (1) mark the seats sold, (2) count how many it changed, (3) if the count was wrong, assume the hold ran out and **delete the seats**. With two calls at once, the second one counts 0 (the first already changed them), thinks the hold ran out, and deletes the seats of a booking that was just paid for.

**The fix** (in `booking.service.ts`). One atomic update decides who wins:

```ts
bookingsCollection.findOneAndUpdate(
  { _id, status: "Awaiting Payment", holdExpiresAt: { $gt: now } },  // only if still waiting and hold not over
  { $set: { status: "Confirmed", ... } }
)
```

MongoDB runs one `findOneAndUpdate` on a document completely before the next, so only one call can change `Awaiting Payment` to `Confirmed`. The loser reads the booking again, sees `Confirmed`, and stops. Only the winner touches the seats. (The real code wraps this in a transaction: topic 9.)

This was tested by sending the IPN and the browser return at the same time: one booking, confirmed once, seat kept.

**Look up.** "race condition", "idempotent API", "MongoDB findOneAndUpdate atomic", "optimistic concurrency" (then topic 9: transactions).

## 6. JavaScript you will meet in this code

| Thing | Where | Look up |
| --- | --- | --- |
| `Promise`, `.then()` vs `async`/`await` | `validatePayment` and `hasPaymentFailed` use `.then` (like the docs); the rest uses `await`. They do the same thing. | "JavaScript promises", "async await" |
| `.catch()` and `try/catch` | `/success` turns any error into the fail page; `/ipn` turns it into a `500`. | "error handling with async await" |
| `encodeURIComponent` | `val_id` goes into a URL. Encoding stops a fake `val_id` like `x&store_id=...` from changing the URL. | "URL encoding", "parameter injection" |
| `?.` and `??` | `req.body?.tran_id ?? ''`: no crash if the body is missing. | "optional chaining", "nullish coalescing" |
| A union type like `'confirmed' \| 'refunded' \| 'notConfirmed'` | The result of `confirmPaidBooking` | "TypeScript union types" |

## 7. Express things in this code

| Thing | Where | Look up |
| --- | --- | --- |
| `express.urlencoded()` | `app.ts`. SSLCommerz posts a **form**, not JSON; without this, `req.body` is empty. | "express urlencoded vs json" |
| `res.redirect(303, url)` | `/success`, `/failed` send the browser to the web app. 303 = "now go there with GET". | "HTTP 303 See Other" |
| Middleware (`verifyPassenger`) | `/init` needs a signed-in passenger; `/success`, `/failed`, `/ipn` cannot have one (SSLCommerz calls them). | "Express middleware" |

## 8. Environment variables (`.env`)

**What it is.** Secrets (store id, password) live in `api/.env`, never in code or git. `dotenv` reads `NAME=value` lines into `process.env.NAME`.

**The mistake that broke Pay.** `.env` had `const store_id = ...`. That is JavaScript, not `.env` format, so `process.env.SSLCOMMERZ_STORE_ID` was `undefined`. The correct lines:

```
SSLCOMMERZ_STORE_ID=...
SSLCOMMERZ_STORE_PASSWORD=...
SSLCOMMERZ_IS_LIVE=false
```

Restart the API after changing `.env`; `tsx watch` does not reload it.

**Look up.** "dotenv", "12-factor app config".

## 9. MongoDB transactions

**What it is.** Several database changes that are saved **all together or not at all**. If the server crashes halfway, none of them stay.

**In Cholo.** `confirmBooking` in `booking.service.ts` does two things: set the booking `Confirmed`, and mark its seats sold. Without a transaction, a crash between the two would leave a paid booking whose seats look free. So both run inside `session.withTransaction(...)`:

```ts
const session = client.startSession();
await session.withTransaction(async () => {
  confirmed = await bookingsCollection.findOneAndUpdate(..., { session });  // step 1
  await seatClaimsCollection.updateMany(..., { session });                 // step 2
});
await session.endSession();
```

Every query inside passes `{ session }`; that is what puts it inside the transaction. MongoDB Atlas supports transactions (a local MongoDB needs a "replica set" for them).

**Look up.** "MongoDB transactions Node.js driver", "withTransaction", "ACID".

## 10. Refunds and Transaction Query

Two more SSLCommerz APIs, both in `payment.service.ts`, both written like their docs (`new SSLCommerzPayment(...)` then `.then`).

**Refund API (`sslcz.initiateRefund`)** — `refundPayment`. Used when a customer pays **after** their 5-minute hold ended (decision 0023). SSLCommerz cannot be told to stop taking money at 5 minutes, so Cholo gives it back:

1. Mark the booking `refund.status = "starting"`, but only if it has no refund yet. Same trick as topic 5: one atomic update, so the IPN and the browser cannot refund twice.
2. Call `initiateRefund` with the amount, `bank_tran_id` (from the validation answer) and our booking id as `refe_id`.
3. Save SSLCommerz's answer. `success` = refund started (it can take days to reach the customer). Anything else = `failed`: refund it by hand in the merchant panel; the API log says which booking.

The customer sees **"Ticket holding expired"** (`web/components/bookings/booking-result.tsx`, reason `refunded`).

**Transaction Query (`sslcz.transactionQueryByTransactionId`)** — `hasPaymentFailed`. Used by `/payments/failed`, because anyone can post there. It asks SSLCommerz for every attempt for this `tran_id`. Seats are released right away only if SSLCommerz says each attempt is `FAILED`, `CANCELLED`, `UNATTEMPTED` or `EXPIRED`. A forged post while the customer is still paying gets `PROCESSING` back, so nothing is released.

**Look up.** SSLCommerz docs "Initiate the refund" and "Transaction Query by Transaction ID".

## 11. Aggregation pipelines (the dashboards)

**What it is.** A list of steps ("stages"). MongoDB sends the documents through them one by one, like water through filters, and gives you what comes out the end. `find()` can only pick documents; a pipeline can also add them up, group them and join collections.

**In Cholo.** `api/src/modules/dashboard/`: one file per dashboard (`passenger.service.ts`, `operator.service.ts`, `admin.service.ts`). Every stage has a comment saying what it does. The stages used, from easiest to hardest:

| Stage | Does | Example in Cholo |
| --- | --- | --- |
| `$match` | Keep only some documents (like `find`). Put it **first** so the index is used. | `{ customerId, status: "Confirmed" }` |
| `$project` | Choose and rename the fields to send back. | `seats: "$seats.label"` gives just `["4A","4B"]` |
| `$sort`, `$skip`, `$limit` | Order, then paging. | 20 bookings per page |
| `$addFields` | Add a computed field. | `departsAt: "2026-12-23 21:30"` |
| `$group` | Many documents → one per group, with totals (`$sum`, `$first`). | sales per bus, per operator, per day |
| `$cond` | An if/else inside a stage. | count a trip as upcoming only if it has not left |
| `$facet` | Run several small pipelines on the same documents at once. | one page of bookings **and** the total count |
| `$lookup` | Join another collection (like SQL JOIN). | operator name from `user`, seat count from `operatorBuses` |
| `$dateToString` | Date → text, in a time zone. | confirmation day in `Asia/Dhaka` |

Two traps you will meet:

- `$lookup` needs both sides to be the same type. Cholo stores `operatorId` as text but `user._id` is an ObjectId, so the code converts first with `$toObjectId`.
- `$group` on zero documents returns **nothing**, not zeros. That is why the code says `summary ?? { upcomingTrips: 0, ... }`.

**Try it.** In MongoDB Atlas → Collections → `bookings` → **Aggregation** tab, paste one pipeline stage by stage and watch the result change after each.

**Look up.** "MongoDB aggregation pipeline", "$group accumulators", "$facet", "$lookup".

## 12. Indexes

**What it is.** Like the index at the back of a book: instead of reading every page to find "Khulna", you jump straight to it. Without one, MongoDB reads **every** document (a `COLLSCAN`). With one, it goes straight to the right ones (an `IXSCAN`). With 22 bookings you can't tell the difference; with 2 million you can.

**In Cholo.** `api/src/modules/dashboard/dashboard.indexes.ts`, created each time the API starts (`server.ts`); `createIndex` does nothing if the index is already there. The rule used:

> An index's **first** fields are the ones in the query's first `$match`, in the same order.

Example: the operator dashboard matches `{ operatorId, status }` and the 30-day chart adds `confirmedAt`, so the index is `{ operatorId: 1, status: 1, confirmedAt: 1 }`. The same index also serves queries on just `{ operatorId }` or `{ operatorId, status }` (a "prefix"), but **not** a query on only `{ status }`. That is why the admin dashboard has its own `{ status: 1, confirmedAt: 1 }`.

`sparse: true` on `{ "refund.status": 1 }` keeps only bookings that have a refund in the index, so it stays tiny.

**Check it yourself.** Add `.explain("queryPlanner")` to an aggregate and look for `IXSCAN` (good) or `COLLSCAN` (reads everything). All dashboard queries were checked this way and use their index.

**Costs.** Every index makes writes a little slower and uses memory, so add one only for a query you actually run.

**Look up.** "MongoDB compound index", "ESR rule (Equality, Sort, Range)", "explain IXSCAN COLLSCAN".

---

## Before real money (not done yet)

1. **Public URL for the IPN.** Needs the API deployed. How to run Express on Vercel is still an open question, and choosing a way needs your approval.
2. **Live keys and a registered business** (RQ-30): sandbox only until then.
3. **Refunds that fail** are only in the API log and on the booking's `refund` field; no admin screen shows them yet.
4. **Risky payments** (`risk_level` 1) are confirmed (your choice, decision 0023). Revisit if fraud shows up.

Settled in decision 0023: late payments are refunded, `/payments/failed` asks SSLCommerz first, mismatches are logged, confirmation runs in a transaction.

## Try it yourself

1. Sign in, book a seat, click Pay, choose **Mobile Banking → bKash → Success** in the sandbox. You land on "Booking confirmed".
2. Open the `payments` collection in MongoDB Atlas and find the record: look at `status`, `valid` and `sslcommerzResponse`.
3. Send the forged `curl` from topic 2 with a held booking's id. You land on the fail page, and the `payments` record says `INVALID_TRANSACTION`.
4. Send the same thing to `/payments/ipn`. The answer is `{"received":true,"result":"notConfirmed"}`.
5. Book a seat, click Pay, and in the sandbox click **Failed**. You land on "Payment failed" and the seat is free again.
6. Send a forged `/payments/failed` for a held booking while its SSLCommerz page is still open. The seat stays held.
