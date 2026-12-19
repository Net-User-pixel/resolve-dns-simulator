# Resolve: Interactive DNS Simulator and Publishing Lab

SEN 313: Internet Programming and Technology, Project 3.

A zero-framework web app that makes DNS visible: it animates a lookup from the device through the
resolver, root, TLD and authoritative servers, caches answers with a TTL and a simulated clock, and
shows why a changed record reaches different users at different times.

## Status
| Feature | State |
|---|---|
| Step-by-step resolution (A, AAAA, CNAME, MX, NS, TXT) with a cross-zone CNAME chain | Built, tested |
| Simulated database: 10 fictional domains (RFC 2606 `.test` / `.example`) | Built |
| TTL cache with simulated clock | Built, tested |
| "Change record" demo with two resolvers | Built, tested |
| Troubleshooting mode (6 scenarios) | In progress |
| 10-question quiz | In progress |
| Real subdomain and dig/nslookup evidence | In progress |

## Run locally
Open the folder in VS Code and start `index.html` with the **Live Server** extension. A web server is
needed because the page loads `data/records.json` with `fetch`, which browsers block on `file://`.

## Run the tests
Requires Node 18 or newer: `node --test tests/engine.test.mjs`

## Structure
- `index.html`: page structure
- `css/styles.css`: responsive, high-contrast styling
- `js/dnsEngine.js`: DNS logic (clock, caching resolver, lookup), no DOM
- `js/app.js`: user interface
- `data/records.json`: simulated DNS data
- `tests/engine.test.mjs`: engine tests
