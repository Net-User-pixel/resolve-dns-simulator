Member Contribution Log — SEN 313 Group 3 (Resolve)
Full Name: Kazeem Abdulazeez Ayomide
- Matric Number: [BU24SEN1078]
- GitHub Username: KazeemAbdulazeez
- Role(s): Structure & Content Lead
- Date Tested: 21 Dec 2026
- Device & Browser: HP Windows Laptop, Microsoft Edge

10-Minute Role Task Results
Reviewed Sections 1, 2, and 3, and completed the Troubleshooting lab (5/6) and Quiz (10/10). Specific content notes:

1. Section 1 helper text: "portal.campushub.test follows a chain of two aliases (CNAME) into another domain." — Clear overall, but "CNAME" is not explained on screen for a first-time student. Suggest adding "(an alias record)" or a short hint.
2. Section 2 intro vs table: The intro says "a TTL (time to live) in seconds," but the cache table displays TTL left as "2m 00s" and "1m 30s". Suggest saying "in seconds (shown as minutes/seconds)" so beginners do not get confused.
3. Section 3 intro vs log: The text says "the record's TTL is 300 seconds," while the log later says "[5m 01s] The TTL runs out." Clear once you do the math, but suggesting showing "300 seconds (5 minutes)" in the intro would make it immediately obvious.
4. Section 4 Scenario 1: The dig output uses "status: NXDOMAIN". Suggest adding a short plain-English hint like "(domain name does not exist)" because first-time students may not know NXDOMAIN.
5. Section 4 Scenario 2: Command shows "$ dig @ns1.naijamart.test..." — the @ syntax can confuse beginners. Suggest a small note that @ means "ask this specific DNS server directly".

Bugs, Issues, or Suggestions Found
No visual or functional bugs found on my device during testing. One suggestion: the "Step over" button in Section 3 could be labeled "Skip step" or "Next step" for clarity to new users.

Brief Project Comment (1-2 sentences)
The simulator demonstrates DNS resolution, caching, and TTL expiration very clearly, and the troubleshooting lab helped me understand real-world DNS faults like NXDOMAIN and stale cache.
