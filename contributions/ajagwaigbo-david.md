# Member Contribution Log — SEN 313 Group 3 (Resolve)

**Full Name:** Ajagwaigbo David S.

**Matric Number:** BU24CSC1004

**GitHub Username:** @Khingaj

**Role(s):** Research & Documentation Lead

**Date Tested:** 21 December 2026

**Device & Browser:** Windows laptop, Opera browser

## 10-Minute Role Task Results

### DNS Lookup Test

**Command executed:**
`nslookup net-user-pixel.github.io`

**DNS Server:** dev.opt

**DNS Server Address:** 192.168.100.1

**IP Addresses Returned:**
- 185.199.108.153
- 185.199.109.153
- 185.199.110.153
- 185.199.111.153

**Observation:** The initial DNS request timed out after 2 seconds, but the lookup subsequently returned four IP addresses successfully.

### DNS Concept Explanation

When an A record is changed, a friend may still see the old website because their DNS resolver may have the previous IP address stored in its cache. The Time to Live (TTL) determines how long the cached record remains before it expires. Once the cached record expires, the resolver can perform a fresh lookup and retrieve the updated IP address.

## Bugs, Issues, or Suggestions Found

The initial DNS lookup displayed a timeout message before successfully returning the IP addresses. The lookup eventually completed successfully.

## Brief Project Comment

The DNS simulator demonstrates how domain name resolution and caching work. It also helps explain why changes to DNS records may not be visible immediately to every user.
