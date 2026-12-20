/* Six DNS fault-diagnosis scenarios. All names and addresses are fictional. */
export const SCENARIOS = [
  {
    title: 'The new subdomain that does not exist',
    symptom: 'The clinic launched clinic.healthdesk.test this morning. Every visitor sees "server not found", but the main site works.',
    evidence: `$ dig clinic.healthdesk.test A
;; status: NXDOMAIN
;; ANSWER SECTION:   (empty)
;; AUTHORITY SECTION:
healthdesk.test.   SOA   ns1.healthdesk.test. ...

$ dig healthdesk.test A
healthdesk.test.   180  IN  A  198.51.100.55`,
    question: 'What is the most likely cause?',
    options: ['A resolver cache has expired too early', 'No A or CNAME record was ever created for clinic', 'The MX record has the wrong priority', 'The certificate does not match the hostname'],
    answer: 1,
    explain: 'NXDOMAIN from the authoritative zone means that name does not exist there. The apex name works, so the zone is healthy; only the new name is missing.',
    fix: 'Add an A record (or a CNAME) for clinic in the healthdesk.test zone, then wait for any negative-cache entry to expire.'
  },
  {
    title: 'Changed ten minutes ago, still the old site',
    symptom: 'You moved naijamart.test to a new server at 10:00 and updated its A record. At 10:10 your friend still reaches the old server, but you see the new one.',
    evidence: `Record at 10:00: naijamart.test A 198.51.100.42 -> 198.51.100.142 (TTL 3600)

$ dig naijamart.test A                      (friend's resolver, 10:10)
naijamart.test.   2990  IN  A  198.51.100.42

$ dig @ns1.naijamart.test naijamart.test A  (authoritative, 10:10)
naijamart.test.   3600  IN  A  198.51.100.142`,
    question: 'Why does your friend still see the old address?',
    options: ['The authoritative server has not saved the change', 'Your friend\'s browser blocks the new address', 'Their resolver cached the old answer and 2990 seconds of its TTL remain', 'The root servers must approve every change'],
    answer: 2,
    explain: 'The authoritative server already has the new value. The friend\'s resolver is allowed to reuse the old answer until its TTL runs out. This is the situation section 3 simulates.',
    fix: 'Wait for the TTL to expire. Next time, lower the TTL (for example to 300) a day before a planned move.'
  },
  {
    title: 'Email bounces after a migration',
    symptom: 'Since the website moved to a new host yesterday, email sent to @naijamart.test bounces. The website itself works.',
    evidence: `$ dig naijamart.test MX
naijamart.test.   300  IN  MX  10 mail-old.naijamart.test.

$ dig mail-old.naijamart.test A
;; status: NXDOMAIN`,
    question: 'What is wrong?',
    options: ['The MX record still points at a host that no longer exists', 'The A record for the website is missing', 'The TTL on the MX record is too short', 'The TXT record is missing a verification code'],
    answer: 0,
    explain: 'An MX record names the mail server. Senders look that name up, and it no longer resolves, so delivery fails even though the website is fine.',
    fix: 'Update the MX record to the new mail host and make sure that host has an A record.'
  },
  {
    title: 'DNS is correct but the browser shows a warning',
    symptom: 'Visitors to portal.campushub.test see a full-page security warning. The DNS lookup works.',
    evidence: `$ dig portal.campushub.test A
portal.campushub.test.   120  IN  CNAME  edge.campushub.test.
edge.campushub.test.     120  IN  CNAME  origin.cloudgrid.test.
origin.cloudgrid.test.    90  IN  A      192.0.2.88

Browser: NET::ERR_CERT_COMMON_NAME_INVALID
Certificate is valid only for: origin.cloudgrid.test`,
    question: 'Where is the fault?',
    options: ['A missing A record', 'A resolver that has cached too long', 'A broken CNAME chain', 'The server presents a certificate that does not cover portal.campushub.test'],
    answer: 3,
    explain: 'DNS resolved the name to an address correctly. The problem is at the HTTPS layer: the certificate names a different host than the one the visitor typed.',
    fix: 'Issue a certificate that includes portal.campushub.test on the hosting side. Editing DNS records will not fix this.'
  },
  {
    title: 'The whole domain fails after changing DNS provider',
    symptom: 'edupay.test moved to a new DNS provider two days ago. Now nothing under edupay.test resolves for anyone.',
    evidence: `$ dig edupay.test A
;; status: SERVFAIL

$ dig +trace edupay.test A
test.          NS  ns1.tld-test.net.
edupay.test.   NS  ns1.oldhost.test.      (answer from the .test servers)
;; ns1.oldhost.test: REFUSED (does not host edupay.test)

New provider name servers: ns1.newdns.test, ns2.newdns.test`,
    question: 'What is the most likely cause?',
    options: ['The A record has a typing mistake', 'The name servers registered for the domain still point to the old provider', 'The TTL is set too high', 'The TXT record is missing'],
    answer: 1,
    explain: 'The TLD servers hand out the delegation. That delegation still names the old provider, which no longer hosts the zone, so every lookup ends in failure. The records at the new provider are never consulted.',
    fix: 'Update the domain\'s name servers at the registrar to the new provider\'s name servers.'
  },
  {
    title: 'The record exists, but some resolvers say it does not',
    symptom: 'You added a TXT record to bowenlab.test five minutes ago to verify domain ownership. The verification tool still says "not found".',
    evidence: `$ dig @ns1.bowenlab.test bowenlab.test TXT
bowenlab.test.   300  IN  TXT  "verify=bw-2026"

$ dig @public-resolver bowenlab.test TXT
;; status: NOERROR, ANSWER: 0
;; AUTHORITY SECTION:
bowenlab.test.   1500  IN  SOA  ns1.bowenlab.test. ...`,
    question: 'What explains the difference?',
    options: ['The authoritative server is offline', 'The record was created with the wrong type', 'The root servers have not updated yet', 'The resolver is remembering an earlier "no such record" answer'],
    answer: 3,
    explain: 'Resolvers cache negative answers too (negative caching). The SOA record\'s countdown of 1500 seconds is how long the resolver may keep saying "no TXT record". The authoritative server already has it.',
    fix: 'Wait for the negative-cache time to pass, or confirm by asking the authoritative server directly. Avoid repeatedly querying a name before you have created the record.'
  }
];
