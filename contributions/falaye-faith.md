# Member Contribution Log — SEN 313 Group 3 (Resolve)

- Full Name: Falaye Faith Temiloluwa
- Matric Number: BU24CSC1149
- GitHub Username: @Tazminpearl27
- Role(s): Project Lead
- Date Tested: 21 Dec 2026
- Device & Browser: Itel p40+  Chrome 

## Role Task Results
- Step 1 (Lookup): PASS. 14 steps, followed two CNAMEs to 192.0.2.88, TTL 90s.
- Step 2 (Cache hit): PASS. Resolver turned purple and answered from cache; no other server was asked.
- Step 3 (Cache clock): PASS. At 10m 00s the cached records had expired and the cache was empty.
- Step 4 (Old vs new address): PASS. Alice got the old 192.0.2.14 while Bob got 192.0.2.114. After the TTL expired, Alice got 192.0.2.114.
- Step 5 (Troubleshooting lab): PASS. Wrong choice outlined in red, correct one in green, with an explanation and fix.
- Step 6 (Quiz): PASS. Wrong answers on Q1 and Q3 showed red, green and explanations. Q2 was marked correct.
- Sections 1–5: All worked from a user's perspective in the checks above.
- Deadline/risks: Submission is due 11:00 AM; members without commits will show no contribution.
- Reminders needed: Not Known

## Bugs, Issues, or Suggestions
No functional bugs found on my device during testing.

## Brief Project Comment
I learned that cached DNS records can make one person see an old address until the TTL expires, while someone else already sees the new one.
