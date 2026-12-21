# Member Contribution Log — SEN 313 Group 3 (Resolve)

- **Full Name:** Morenikeji Enioluwa Enife
- **Matric Number:** BU25SEN2001
- **GitHub Username:** @KUT0KI
- **Role(s):** Project Lead
- **Date Tested:** 21 Dec 2026
- **Device & Browser:** Dell Inspiron 7570, Windows 11, Claude desktop built-in browser

## 10-Minute Role Task Results

### Full site check

1. **Section 1, first lookup (portal.campushub.test, type A): PASS.** It followed two CNAME aliases (edge.campushub.test, then origin.cloudgrid.test) and ended at 192.0.2.88 with TTL 90s.
2. **Section 1, second lookup: PASS.** The Resolver turned purple and answered all three records from cache without asking another server.
3. **Section 2, +5 minutes: PASS.** The simulated clock showed 5m 00s and the cache table said it was empty.
4. **Section 3, buttons 1 to 5: PASS.** Alice still got 192.0.2.14 from cache (highlighted purple) while Bob got 192.0.2.114. After step 5, pressing "Alice looks up again" gave Alice 192.0.2.114.
5. **Sections 4 and 5, wrong answers: PASS.** On troubleshooting scenario 1 and quiz questions 1 and 2, my wrong choice was outlined in red, the right answer in green, and an explanation appeared.
6. **Keyboard: PARTLY CHECKED.** Tab showed a clear focus outline on the "Skip to the simulator" link and the navigation links. I did not check the text box or answer options by keyboard.

**Phone width (375px, emulated):** the navigation links wrapped neatly and the page did not scroll sideways.

### Risks before submission (contributions folder, checked 21 Dec 2026)

- Files present: Ayadi Daniel, Fajobi Silas, Kazeem Abdulazeez and Yemi-Adepoju Taiwo.
- Two filenames differ from the assigned ones: `fajobi_silas.md` (should be `fajobi-silas.md`) and `TaiwoYemi-Adepoju.md` (should be `yemi-adepoju-taiwo.md`).
- The report still needs the 200% zoom screenshot and the two keyboard focus screenshots, unless they are already in the group chat.

### Members who still need reminders (no file yet)

Falaye Faith, Akinyemi Sarah, Osundiji Benedict, Adekoya Busayo, Oladeji Ifeoluwa, Emordi Ciara, Amaefule Franklin, Onyenali Arnold, Israel Isaac, Agboola Opeyemi, Ohiri David, Oluwatoyin Peter, Ekanem Ubong, Sehindenmi Joseph, Ajagwaigbo David, Ihejirikah Jesse.

## Bugs, Issues, or Suggestions Found

Suggestion: in Section 3, after step 5, add a line telling the user to press "Alice looks up again", so they can see Alice receive the new address.

## Brief Project Comment

The simulator shows clearly why a friend can still see an old site: their resolver keeps the old answer until the TTL runs out.
