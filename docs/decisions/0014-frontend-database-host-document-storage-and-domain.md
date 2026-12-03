# Decision 0014 — Frontend Framework, Database Host, Verification Document Storage and Domain

- **Status:** Confirmed
- **Source:** Project owner, Stage 5 Q&A, 2026-12-01 and 2026-12-02.
- **Relationship:** Refines the `0001` constraint on additional technologies for the web client framework only. Does not change `0001`, `0012` or `0013`.

## Decisions

| # | Area | Decision |
| --- | --- | --- |
| 1 | Frontend framework | **Next.js** is the chosen web client framework. |
| 2 | Database host | **MongoDB Atlas** hosts MongoDB. Region is not chosen. |
| 3 | Verification documents | Operator verification documents are **stored in MongoDB with a file-size cap of 2 MB per file**; no separate file-storage service. Accepted file types and retention remain open (RQ-22, RQ-11, RQ-13). |
| 4 | Domain | One domain for the web client and the API, served by **two Vercel projects** (web and API) from one repository, joined by routing. |
| 5 | API boundary | **Express.js is the only API.** Next.js renders the UI and holds no API routes. |
| 6 | Email failures | **No retry record for now.** A failed email send is not retried by Cholo; Resend does not retry quota failures either. In-app notification remains available (`0011`). Revisit if email loss proves material. |

## Constraints attached to these decisions

- Express.js remains the confirmed backend (`0001`). This record does not authorize using Next.js to replace or duplicate it.
- Accepted file types and retention are not decided (RQ-22, RQ-11, RQ-13).
- Atlas region, cluster tier, Vercel plan and Resend plan are not decided (S5-OQ-02, S5-OQ-06).
- No dependency is installed and no implementation is approved.
