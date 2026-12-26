Member Contribution Log — SEN 313 Group 3 (Resolve)
Full Name:  Ohiri David Chimaobi
- Matric Number: Bu24csc1034
- GitHub Username: D232jr
- Role(s): Quality Lead
- Date Tested: 26 Dec 2026
- Device & Browser: iPhone (5G), [Safari / Chrome / WhatsApp in-app browser]

10-Minute Role Task Results
- Quality Lead:
  - Step 1 (Section 1 — Domain lookup, `portal.campushub.test` A record): PASS — Uncached lookup resolved the full 14-step CNAME chain (`portal.campushub.test` -> `edge.campushub.test` [TTL 120s] -> `origin.cloudgrid.test` [TTL 120s] -> A `192.0.2.88` [TTL 90s]). Repeat lookup returned all 3 records directly from cache with no upstream servers asked.
  - Step 2 (Section 2 — Cache and simulated clock): PASS — At `0s`, the cache held `portal.campushub.test` (`2m 00s`), `edge.campushub.test` (`2m 00s`), and `origin.cloudgrid.test` (`1m 30s`). Advancing the clock to `5m 00s` cleared the cache completely.
  - Step 3 (Section 3 — Why my friend still sees the old site): PASS — After updating `campushub.test` from `192.0.2.14` to `192.0.2.114`, Alice still received the old cached address (`192.0.2.14`, `5m 00s` TTL left), Bob received the new address (`192.0.2.114`) from the authoritative server, and the old cached entry was discarded at `10m 01s`.
  - Step 4 (Section 4 — Troubleshooting lab, Scenario 1 of 6): PASS — Correctly identified "No A or CNAME record was ever created for clinic" as the cause of `NXDOMAIN` on `clinic.healthdesk.test`.
  - Step 5 (Section 4 — Troubleshooting lab, Scenario 2 of 6): PASS (tested feedback) — Selected "The authoritative server has not saved the change" for `naijamart.test`; the feedback correctly explained the answer is "Their resolver cached the old answer and 2990 seconds of its TTL remain."
  - Step 6 (Section 5 — Check what you learned, Quiz): IN PROGRESS (1/2 shown) — Question 1 of 10 (main job of DNS) was marked incorrect after choosing "Encrypting web traffic" (correct answer: "Translating names into IP addresses and other records"). Question 2 of 10 (uncached lookup order) was answered correctly ("Resolver, root, TLD, authoritative").
- Design Lead: Tested on iPhone in dark mode. Sections 1–5 are readable and well-spaced, with clear green/red feedback borders for correct and incorrect quiz/lab selections. On mobile, the `Resolve` heading overlaps the top `WhatsApp` back-link/status overlay in the screenshots, and the `Skip the animation` checkbox sits very close to the `Look up` button.
- Structure & Content Lead: Reviewed key prompts and explanations across all five sections, including `"portal.campushub.test follows a chain of two aliases (CNAME) into another domain."`, `"The record's TTL is 300 seconds, so a resolver may keep the old answer that long."`, `"NXDOMAIN from the authoritative zone means that name does not exist there."`, and `"DNS maps human-readable names to data such as IP addresses, mail servers and text records."` Content is clear overall; adding brief inline hints for terms like `CNAME`, `NXDOMAIN`, and `@` in `dig` output would help beginners.
- Research & Docs Lead: DNS concept checks verified from screenshots — (1) Uncached lookups resolve in order: resolver -> root -> TLD -> authoritative; (2) `NXDOMAIN` means no A/CNAME record exists in the authoritative zone; (3) Stale records persist until TTL expires (e.g., 2990s remaining on `naijamart.test`). Demo-question answer: DNS translates human-readable names into records like IP addresses rather than encrypting traffic. Resolvers cache answers for their TTL, so updating an authoritative record does not immediately clear old cached entries on other networks. No live `nslookup` output was captured in the screenshots.

Brief Project Comment (1–2 sentences) — Resolve clearly demonstrates DNS resolution, CNAME chains, caching, TTL expiration, and stale-record troubleshooting step by step. The troubleshooting lab and quiz explanations effectively reinforce why cached records can outlive an authoritative DNS update.
