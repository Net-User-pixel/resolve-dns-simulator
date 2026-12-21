 Member Contribution Log — SEN 313 Group 3 (Resolve)

- Full Name: Amaefule Franklin Onyedikachi
- Matric Number: BU24SEN1056
- GitHub Username: @blueturntyoungin10
- Role(s): Quality Lead
- Date Tested: 21 Dec 2026
- Device & Browser: HP Laptop, Chrome

10-Minute Role Task Results 
Inspected sections 1,2,3,4,5 and the laptop keyboard-only check

Section 1: Look up a domain
What I did: Refreshed the page, entered `portal.campushub.test` (record type A) and clicked Look up. Then I clicked Look up a second time straight away.

First lookup (cache miss): The simulator showed a 14-step lookup:
- The resolver had a cache miss, so it started at the root server (`a.root-sim.net`), which referred it to the TLD server (`ns1.tld-test.net`). The TLD server then referred it to the authoritative server (`ns1.campushub.test`).
- The authoritative server said `portal.campushub.test` is a CNAME for `edge.campushub.test` (TTL 120s). The resolver had to repeat the whole root → TLD → authoritative trip for that name.
- `edge.campushub.test` is another CNAME, for `origin.cloudgrid.test` (TTL 120s). The resolver repeated the trip a third time, this time ending at `ns1.cloudgrid.test`, which held the final answer.
- The final answer was `origin.cloudgrid.test A 192.0.2.88` (TTL 90s). The resolver stored it for 90s and returned it to my device.
Records found:
- `portal.campushub.test` CNAME `edge.campushub.test`
- `edge.campushub.test` CNAME `origin.cloudgrid.test`
- `origin.cloudgrid.test` A `192.0.2.88`

Second lookup (cache hit): The Resolver box turned purple. Each step said "Cache hit" with its remaining TTL (120s, 120s and 90s), and "No other server is asked". The answer came back immediately.
Result: Pass

Section 2: The cache and the clock
What I did: After the Section 1 lookups, I scrolled to "The cache and the clock" and clicked +5 minutes.
What I saw: The simulated time moved to 5m 00s. The "Records held in the resolver's cache" table, which had held the three records from Section 1 (the two CNAMEs and the A record), now said "The cache is empty. Look up a domain in section 1."
Why: Every record has a TTL (time to live): 120s for the two CNAME records and 90s for the A record. Five minutes (300s) is longer than all of them, so every entry expired and the resolver dropped it. The next lookup would be a cache miss and need the full root → TLD → authoritative trip again.
Result: Pass

Section 3: Why my friend still sees the old site
Setup: The A record for `campushub.test` has a TTL of 300 seconds, so a resolver may keep an old answer for up to 5 minutes. The record is being changed from `192.0.2.14` to `192.0.2.114`.

What I did: Clicked buttons 1 to 5 in order. The log showed:
1. [5m 00s] Alice looked up the site and got `192.0.2.14` by asking the authoritative server.
2. [5m 00s] I changed the A record to `192.0.2.114`. The authoritative server has the new address, but resolvers that cached the old one don't know yet.
3. [5m 00s] Alice looked again and got `192.0.2.14` from her cache, the old address (stale cache).
4. [5m 00s] Bob, who had never visited, got the new address `192.0.2.114` from the authoritative server.
5. [10m 01s] The clock advanced past the TTL and the cached copies of the old answer were discarded. Alice then got the new address `192.0.2.114`.
Why: Alice and Bob use different resolvers. Alice's resolver had the old answer cached and keeps using it until the TTL runs out. Bob's resolver had nothing cached, so it asked the authoritative server and got the new record straight away. This is why a friend can still see the old site after a change: they are being served from a cache until the TTL expires.
Result: Pass

Sections 4 & 5 (Wrong-answer test): PASS.
  - Section 4, Scenario 1 ("The new subdomain that does not exist"): I picked the wrong option "The certificate does not match the hostname". My pick was outlined in red, the correct answer "No A or CNAME record was ever created for clinic" turned green, and an explanation appeared: "NXDOMAIN from the authoritative zone means that name does not exist there. The apex name works, so the zone is healthy; only the new name is missing."
  - Section 5, Question 1 ("What is the main job of DNS?"): I picked the wrong option "Encrypting web traffic". My pick turned red, the correct answer "Translating names into IP addresses and other records" turned green, and the explanation said DNS maps human-readable names to data such as IP addresses, mail servers and text records.
  - Section 5, Question 2 ("In a full lookup that is not cached, which order do the servers answer in?"): I picked the wrong option "Authoritative, TLD, root, resolver". My pick turned red, the correct answer "Resolver, root, TLD, authoritative" turned green, and the explanation said the resolver asks the root, which points to the TLD servers, which point to the authoritative server that holds the real record.

   Section 6 (Keyboard-only check): PASS.
 After one initial click on the page to give it focus, I did not use the mouse or trackpad. Pressing Tab first showed a "Skip to the simulator" link with a focus outline. The next Tab stops went through the navigation links, and the outline was clearly visible on the "Cache and clock" link (screenshot taken). Tab then reached the Domain name box, which also showed a clear teal outline (screenshot taken).
  - In the Troubleshooting lab (Section 4), I used the Up/Down arrow keys to move between the options, then Tab to Check answer and Enter. I picked the wrong option "The authoritative server has not saved the change" on the naijamart.test scenario ("Why does your friend still see the old address?"). It was outlined in red, the correct answer "Their resolver cached the old answer and 2990 seconds of its TTL remain" turned green, and an explanation appeared. After the explanation, the focus outline moved to the Next button.

 Bugs, Issues, or Suggestions Found
No visual or functional bugs found on my device during testing.

Brief Project Comment
The simulator shows clearly that a CNAME chain makes a lookup longer, and that TTL is why a friend can still see the old address after a change.
