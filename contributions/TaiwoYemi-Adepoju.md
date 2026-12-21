Member Contribution Log — SEN 313 Group 3 (Resolve)
Full Name: Yemi-Adepoju Taiwo
- Matric Number: BU24SEN1051
- GitHub Username: yemiadepojutaiwo-ux
- Role(s): Quality Lead (Cross-Device Testing & Keyboard Test)
- Date Tested: 21 Dec 2026
- Device & Browser: [iPhone, Safari - confirm]

10-Minute Role Task Results

1. Section 1 (Look up a domain): PASS - Looked up portal.campushub.test (type A). The animated lookup ran 14 steps through device, resolver, root, TLD and authoritative servers, following the CNAME chain portal -> edge.campushub.test -> origin.cloudgrid.test, and ended at 192.0.2.88 (TTL 90s).
2. Cache hit: PASS - Second lookup (Skip the animation ticked) turned the Resolver purple. Every step said "Cache hit... No other server is asked", with TTL left of 120s, 120s and 90s, and the cache table showed all three records.
3. Section 2 (cache and clock): PASS - Tapped +5 minutes; simulated time advanced to 5m 00s and the cache table showed "The cache is empty." Later it also showed an empty cache at 15m 01s.
4. Section 3 (old site): PASS - Ran buttons 1 to 5 in order. Alice got 192.0.2.14, the record was changed, and Alice then got 192.0.2.14 again from her cache (5m 00s of TTL left, purple, marked as the OLD address). Bob got 192.0.2.114 from the authoritative server, and at [10m 01s] the TTL ran out and cached copies of the old answer were discarded.
5. Sections 4 & 5 (wrong-answer test): [PASS - confirm Section 5] Section 4, Scenario 4 of 6 ("DNS is correct but the browser shows a warning"): picked "A resolver that has cached too long" first; it was outlined coral/red, the correct answer ("The server presents a certificate that does not cover portal.campushub.test") turned green, and a "Not quite" explanation appeared. Section 5 quiz: completed all 10 questions and scored 2/10 (20%). [Add: on 2 questions I picked a wrong option first, and saw red outline, green answer, explanation.]
6. Keyboard-only check: N/A - Tested on a phone, no laptop available.

Bugs, Issues, or Suggestions Found
No functional bugs on my phone; buttons were easy to tap and everything responded. Suggestions: (1) Section 4 says the old resolver has "2990 seconds of its TTL remain" while Section 3 says the record's TTL is 300 seconds, which could confuse beginners. (2) On my phone the green highlighted option looked larger than the other options in Scenarios 4 and 5. (3) Section 3's timeline timestamps start at 5m 00s and 15m 01s because the clock from Section 2 carries over.

Brief Project Comment (1-2 sentences)
The simulator made DNS lookups, caching and TTL expiry easy to see, and the stale-cache demo showed clearly why Alice and Bob get different addresses.
