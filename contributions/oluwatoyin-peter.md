Member Contribution Log — SEN 313 Group 3 (Resolve)

* Full Name: Oluwatoyin Peter Olamide
* Matric Number: BU24SEN1082
* GitHub Username: @Yungpizzy
* Role(s): Quality Lead (Cross-Device Testing & Keyboard Test)
* Date Tested: 21 Dec 2026
* Device & Browser: HP Laptop, Microsoft Edge

10-Minute Role Task Results

Inspected Sections 1, 2, 3, 4 and 5 of the Resolve DNS Simulator.

Section 1: Look up a domain

What I did: Entered portal.campushub.test and clicked Look up.

First lookup (cache miss): The simulator displayed a multi-step DNS lookup:

* portal.campushub.test was identified as a CNAME for edge.campushub.test.
* edge.campushub.test was identified as a CNAME for origin.cloudgrid.test.
* origin.cloudgrid.test returned an A record with the IP address 192.0.2.88.
* The final A record had a TTL of 90 seconds.

Result: PASS — The simulator completed the DNS resolution and returned the expected IP address.

Section 2: The cache and the clock

What I did: Advanced the simulated clock to check whether expired DNS records would be removed from the resolver’s cache.

* The simulated time reached 10 minutes and 1 second.
* The resolver’s cache became empty.
* The expired records were no longer available in the cache.

Result: PASS — The cache cleared after the TTL expired.

Section 3: Why my friend still sees the old site

What I did: Completed the five steps in the required order to test DNS propagation.

* Alice first looked up the website and received the old IP address 192.0.2.14.
* The A record was changed to the new IP address 192.0.2.114.
* Alice looked up the website again and still received 192.0.2.14 from her cache, with 5 minutes of TTL remaining.
* Bob looked up the website and received the new IP address 192.0.2.114 from the authoritative server.
* After the TTL expired at 10 minutes and 1 second, the old cached record was discarded.
* Alice looked up the website again and received the new IP address 192.0.2.114.

Result: PASS — The test demonstrated how DNS caching can cause different users to temporarily receive different IP addresses until the TTL expires.

Section 4: Troubleshooting Lab

What I did: Completed all six troubleshooting scenarios and identified the likely causes of the DNS problems.

* Identified missing DNS records as a cause of lookup failure.
* Identified cached old records as a cause of outdated results.
* Identified an incorrect MX record as a cause of email delivery problems.
* Identified certificate name mismatch as a cause of HTTPS warnings.
* Identified outdated nameserver settings as a cause of DNS problems.
* Identified negative caching as a cause of continued NXDOMAIN responses.

Result: PASS — Scored 6 out of 6 (100%).

Section 5: Check what you learned

What I did: Completed the 10-question DNS knowledge quiz.

* Answered questions covering DNS resolution, caching, TTL, DNS record types and authoritative servers.
* Scored 9 out of 10 (90%).
* Tested an incorrect answer and observed the incorrect option highlighted in red/coral.
* The correct answer was highlighted in green, and an explanation was displayed.

Result: PASS — Scored 9 out of 10 (90%).

Laptop Keyboard-Only Test

What I did: Reloaded the simulator and used the keyboard to navigate through the interactive elements.

* Pressed Tab to move between boxes and checked that the focus outline appeared.
* Used the ↑ and ↓ arrow keys to move between radio-button options.
* Pressed the Spacebar to select an option.

Result: PASS — Successfully navigated and selected options without using a mouse or trackpad.
The full keyboard-only navigation test has not yet been confirmed.

Bugs, Issues or Suggestions Found

No functional issues were observed during the completed simulator tests. The full keyboard-only accessibility test remains unverified.

Brief Project Comment

The Resolve DNS Simulator provided a practical understanding of DNS resolution, recursive resolvers, authoritative servers, DNS caching, TTL expiration, DNS propagation and troubleshooting common DNS problems.
