# Authentication and Access

| ID | Rule | Status |
| --- | --- | --- |
| SEC8-A-01 | Sign-in methods: email and password, and Google. Both through Better Auth at `/api/auth/*`. | Confirmed (`0012`, `0019`) |
| SEC8-A-02 | Passwords are stored only as salted hashes by Better Auth; Cholo never stores or logs a password. | Proposed |
| SEC8-A-03 | A verified email is required before booking, paying, or registering as an operator. A Google account whose email Google reports as verified counts as verified. | Confirmed (booking, paying, registering); Google rule Proposed |
| SEC8-A-04 | Browsing and viewing seats need no sign-in (`0017`). Selecting seats and booking need sign-in. | Confirmed |
| SEC8-A-05 | Recovery is by an emailed single-use link that expires (proposed 1 hour). A reset ends all other sessions. | Confirmed (link); expiry Proposed |
| SEC8-A-06 | Sessions are server-side cookies: HttpOnly, Secure, SameSite=Lax. Idle expiry proposed 7 days sliding, absolute 30 days. | Proposed (RQ-21) |
| SEC8-A-07 | Roles: Customer, Operator, Super Admin, taken from the stored account, never from the request. Role is checked on every call (Stage 7 AUTHORIZATION). | Confirmed |
| SEC8-A-08 | Operator data access is always scoped to the caller's operator. A cross-operator attempt returns not found and is written to the audit log. | Proposed (S7-OQ-10) |
| SEC8-A-09 | Super Admin accounts are created by seeding at deployment, not through any screen or API. Operator accounts start as customers who register and wait for approval (`0018`). | Proposed |
| SEC8-A-10 | Rate limits (proposed): sign-in 10 per 15 minutes per address and per email; recovery 5 per hour; search and seat view 120 per minute per address; booking create 10 per minute per customer; payment start 5 per minute per customer. Over limit returns 429 `RATE_LIMITED`. | Proposed |
| SEC8-A-11 | CSRF: state-changing calls need the session cookie plus a same-site origin check (Origin header must match Cholo domains). SSLCommerz callbacks are exempt and use SEC8-P-06 instead. | Proposed |
| SEC8-A-12 | Because both Vercel projects share one domain, CORS allows only the Cholo domain. | Proposed |
| SEC8-A-13 | Multi-factor sign-in, social providers other than Google, and phone-number sign-in are not designed. | Not designed |
