Member Contribution Log — SEN 313 Group 3 (Resolve)
Full Name: Akinyemi Sarah Desire

Matric Number: BU24CSC1012

GitHub Username: sarah-12-source

Role(s): Structure & Content Lead; Research & Documentation Lead

Date Tested: 21 December 2026

Device & Browser: HP Laptop, Google Chrome

10-Minute Role Task Results
1. Structure & Content Lead
I attempted to access the Resolve DNS Simulator website to review Sections 1, 2 and 3, and test Sections 4 and 5. However, the website could not be reached on my device, so I could not complete these checks.

2. Research & Documentation Lead
I used Command Prompt to perform an nslookup on net-user-pixel.github.io.

DNS lookup results:

IPv4 addresses:

185.199.109.153
185.199.111.153
185.199.108.153
185.199.110.153
IPv6 addresses:

2606:50c0:8000::153
2606:50c0:8003::153
2606:50c0:8001::153
2606:50c0:8002::153
The DNS lookup was successful, but my curl connection test failed.

Answer to the lecturer’s demo question:

When an A record is changed, a friend may still see the old website because their computer has stored the previous IP address in its DNS cache. The old information remains until its Time To Live (TTL) expires. After that, the computer performs another DNS lookup and can receive the new IP address.

Bugs, Issues, or Suggestions Found
The project website could not be accessed from my device during testing. The curl connection test also failed.

Brief Project Comment
The project helps demonstrate how DNS works and how caching can affect the website address users receive.
