# Francisco’s Coffee House — QA report

## Summary

**Verdict: usable as a concept preview; resolve the high-priority interaction and content issues before public launch.** The production build and TypeScript check pass. All six routes render, the 81 board-menu rows match their source data, the two A4 pages fit, and basic navigation works in Chromium, Firefox and WebKit. No confirmed application crash or site-wide blocker was found.

The 10 most important fixes/decisions, in order:

1. **F01:** Keep the intro from blocking customers or hiding keyboard focus; it was still covering Home at the 10.35-second slow-3G checkpoint.
2. **F02:** Preserve the unknown-price disclosure in every pop-up.
3. **F03:** Normalize search so ordinary spellings such as “cafe latte” and “non coffee” find existing products.
4. **F04:** Make category links usable while a search is active.
5. **F05:** Confirm the known menu questions and explain the asterisks/currency/absence marks. Matching the data does not establish business accuracy.
6. **F06:** Confirm the actual shop entrance/map destination and reconcile the street spellings; verify the phone with the owner.
7. **F07:** State the confirmed reward and required stamps. The unbuilt digital stamp card is an acknowledged scope gap, not a failed implemented feature.
8. **F08:** Replace or reduce the prominence of visibly soft food photographs.
9. **F09:** Give keyboard focus enough contrast in the light theme.
10. **F10:** Reconcile the current palette and Home structure with HANDOFF.md. **Owner approval needed** for brand/page-structure changes.

Other findings below concern print completeness/readability, availability wording, the wheel message, first-visit orientation, product explanations, maintenance instructions and gallery alt text. No source fix was applied.

## Test basis and safeguards

- Date: **4 December 2026, Asia/Manila**. Target: `E:\Coding-Projects\Francisco's Coffee House`. The earlier nested `Franciscos-Coffee-House` folder is no longer present; the root is the current Next.js app.
- Read **AGENTS.md**, **README.md**, and **docs/HANDOFF.md** before testing. HANDOFF is treated as the stated design/content reference; differences are identified rather than silently resolved. The user’s current description confirms a single 24-hour café in Tuguegarao. Its hours are therefore not reported as an invented fact, even though the older handoff calls hours unconfirmed.
- Ran `npm install` (74 packages audited, zero vulnerabilities reported), `npm run build` (Next.js 16.5.0, all routes generated), `npm run start -- --hostname 127.0.0.1` and `npx tsc --noEmit`. All exited successfully or, for start, reached Ready. The production server was used at `http://127.0.0.1:3000`.
- Playwright browser builds: **Chromium 151.0.7922.34**, **Firefox 153.0**, **WebKit 26.5** on Windows. Official browser binaries and the accessibility auditor were installed in the QA scratch directory, not in the app’s dependencies.
- The primary matrix contained **246 captures/checks**: 82 per engine. Each engine covered 1440×900, 768×1024, 390×844, 320×640 and 844×390 landscape; all six routes in both light states; Menu card and Look closer at each size; and all six routes at desktop/phone with reduced motion. This is not a claim that every possible interaction was repeated for every combination.
- Real input tests included mouse, keyboard-only navigation, touch emulation, wheel clicks/drag/Enter, native dialog Esc/Close and drawer navigation. All distinct app buttons/links were exercised in Chromium; the shared header was clicked on every route. The additional engines received clean navigation, intro, Lights, search, Menu card and zoom checks.
- Screenshots are in [qa-screenshots/](qa-screenshots/). Generated PDFs and raw test results stayed in the QA scratch folder; only this report and screenshot evidence were added to docs.
- “Concept preview” and `noindex,nofollow` are intentional and were **not** treated as defects.

## Separate role passes

### 1. Clueless customer

“I’m on my phone and I just want somewhere open. I don’t know these coffee names.” I opened Home at 390×844, encountered the intro, tried the craving routes, searched for a familiar latte and opened Visit. The logo identifies a coffee house; “Open now, 24 hours” is clear once visible. All three craving links land on real sections. Coffee table prices are easy to compare once reached.

The intro gets in my way, “cafe latte” wrongly appears unavailable, and names such as Machonut do not explain what I would receive. Home gives me no visible Tuguegarao location. Bakery prices are mostly unknown; some pop-ups even hide that fact. I would ask: **“Let me see the page immediately, tell me where you are, and explain what I’m ordering.”** See F01–F05, F15–F16.

### 2. Regular customer

“I know I want a silog. Show me the price and the number.” I used Menu → Silog, searched known products, opened the special, refreshed /menu#silog, and used back/forward. On a fresh phone Home, **two taps** (Menu, then Silog, with a horizontal chip scroll if needed) expose the prices; typing “silog” after opening/focusing search also works. The special’s name and displayed price are visible on Home with no extra tap once scrolled into view; **one tap** opens Bakery. To reveal the number from phone Home takes **two taps** (navigation, Visit); the call link is the third tap to request dialing. These counts exclude scrolling, typing and any intro Skip.

Deep links survive refresh; back returned to /menu#silog and forward returned to /cafe. All menu price comparisons passed. The annoyance is switching categories after searching: Silog does nothing useful until I clear the query. I would ask: **“Don’t make me clear a hidden filter just to change category.”** See F03–F05.

### 3. Loyal customer

“I collect stamps. What do I get, and how close am I?” I opened Rewards from Home and the drawer, read every rule and clicked its call link. It clearly says one stamp per transaction, explains the physical-card conditions, and gives a route to ask staff. There is no working digital stamp card; this was explicitly identified as unbuilt in the brief, and the page does not claim that I can track stamps online.

The reward itself and the number of required stamps are absent, so I cannot judge the benefit. I would ask: **“Tell me the actual reward and stamp target before listing all the restrictions.”** No reward or threshold has been invented in this report. See F07.

### 4. Staff

“A customer asks: is this available, and how much?” I searched the List, opened product details, switched to Menu card, zoomed/panned the sheets, triggered Print, and reviewed both rendered A4 pages. All **81** board rows agree across source, List, Menu card and PDF; all **38** available item buttons open and close. Print produces exactly two unclipped pages.

Bakery/beans are absent from the two-page card, including the special. Some unknown-price pop-ups drop the price line. Beans say both “available now” and to ask about availability. The README points price editors to the wrong file for drinks/food; the daily special also has a second independently stored name/price. There is no staff editing screen. I would ask: **“Give us one reliable price/special update procedure and don’t print an apparently complete menu that leaves out pastries.”** See F02, F05, F11–F13, F17. A new admin page, CMS, service or paid workflow would require **Owner approval needed**; none was added.

### 5. Owner

“Will this make someone visit the correct café, and can we keep it accurate?” I checked Home, Rewards, Visit, the 404, metadata, the map and external destinations. Directions opened Google Maps with the configured plus-code destination. Facebook opened a page titled “Francisco's Coffee House | Tuguegarao City | Facebook.” Both telephone clicks dispatched tel:+639279246006; no real call was placed. Day/night photos and Manila time passed controlled-clock checks.

The actual storefront entrance, two street spellings, live prices and special availability cannot be established from these tests. Recognizable staff/group photos are displayed; permission to publish them is **unverified**, not presumed absent. Page titles and descriptions exist; a social-share image is not declared in the metadata inspected. Hosting, the final domain and production HTTPS were not provided for verification. I would ask: **“Confirm our location, contact details, menu questions and photo permissions before we launch; keep the preview label until then.”** See F05–F08, F10, F13, F15, F17. The preview’s noindex is correct for its present stage.

### 6. Designer

“Does this feel like a particular warm café rather than a generic template?” I reviewed dark/light desktop and phone views, the smallest/landscape layouts, photo galleries, pop-ups, both print pages and reduced-motion states. Lora/DM Sans, the original logo, actual bicycle wall, restrained spacing and clear price columns give it a recognizable café identity. No horizontal page overflow or undersized visible app tap target was measured in the matrix. The preference for dark versus oat is a **matter of taste** until the handoff discrepancy is resolved.

The concrete weaknesses are blurry enlarged food crops, weak light-theme focus, tiny print size labels and incomplete product context. The default charcoal/gold theme and present Home content differ materially from the handoff. I cannot establish AI provenance from an image’s appearance and make no claim that any asset was generated. I would ask: **“Keep the room’s identity, improve the food imagery, and agree which brand/layout rules are current.”** See F08–F12, F16 and F18.

## Findings

Severity describes the user/launch impact. F05–F06 are **confirmation gates**, not assertions that the supplied values or destination are wrong. Proposed fixes are report-only examples.

### F01 — Let me read the menu while the bicycle plays.

- **Roles:** Clueless, Regular, Designer
- **Page/device:** Home; all engines; phone/desktop, especially slow 3G
- **Severity:** High
- **Type:** usability, accessibility, performance
- **Steps:** Open a fresh browser session at /. While the intro covers the viewport, press Tab. Repeat with 400 ms latency and 50,000 B/s down/up.
- **Expected vs actual:** Expected: the supplied intro is skippable and never blocks content (HANDOFF §4.8). Actual: a full-screen white layer intercepts the page; Tab focuses an underlying header element. At the 10.35-second slow-3G checkpoint the intro was still visible. Its timer starts after client hydration, rather than establishing a navigation-wide deadline.
- **Evidence:** [Keyboard under intro](qa-screenshots/chromium-intro-keyboard-focus.png); [slow 3G](qa-screenshots/slow-3g-home.png); components/Intro.tsx:9, components/Intro.tsx:27, app/globals.css:56.
- **What that person wants:** “Let me read the menu while the bicycle plays.”
- **Approach:** Use a small/in-page decorative intro that leaves content and focus visible. Keep Skip and Esc; avoid late insertion of a full-screen cover. If choosing a blocking modal instead, that conflicts with the handoff and needs an explicit design decision.
- **Sample fix:** Text wireframe: [Home content remains usable] + [Bicycle clip · Skip].

### F02 — Don’t make the price disappear when I tap an item.

- **Roles:** Clueless, Staff, Owner
- **Page/device:** /menu List → described item pop-ups; desktop/phone
- **Severity:** Medium
- **Type:** logic, content
- **Steps:** Open Matcha Chunkie Cookies, Carrot Muffin with Cream Cheese, Arabica Medium, Arabica Dark or Gingoog beans.
- **Expected vs actual:** Expected: an unknown price remains explicit. Actual: the grid says “Price to confirm”, but these five pop-ups omit the price because they have a description. Other unknown-price pop-ups correctly show it.
- **Evidence:** [Cookies](qa-screenshots/popup-matcha-chunkie-cookies-price-to-confirm.png); [beans](qa-screenshots/popup-arabica-medium-price-to-confirm.png); components/Menu.tsx:157.
- **What that person wants:** “Don’t make the price disappear when I tap an item.”
- **Approach:** Model variant prices separately from a description. Always show the price/unknown state for normal bakery/bean items; preserve the valid multi-size drink summary.
- **Sample fix:** For normal items: <p>{price(open.price)}</p>. For variant drinks: render a separate variant-price list, not an about-text exception.

### F03 — I shouldn’t need an accented keyboard or your exact spelling.

- **Roles:** Clueless, Regular, Staff
- **Page/device:** /menu search; Chromium desktop/phone
- **Severity:** Medium
- **Type:** usability, logic
- **Steps:** Search “cafe latte”, then “café latte”; search “non coffee”, then “non-coffee”. Also search “iced”.
- **Expected vs actual:** Expected: common accent/punctuation variants find the same products. Actual: unaccented/hyphen-free queries return zero, while the exact forms find 1 and 5 rows respectively. “iced” returns zero despite iced sizes being offered. Case and surrounding spaces already work.
- **Evidence:** [Search cafe latte](qa-screenshots/search-cafe-latte.png); components/Menu.tsx:23.
- **What that person wants:** “I shouldn’t need an accented keyboard or your exact spelling.”
- **Approach:** Normalize accents and punctuation consistently for query and index. Include confirmed size labels in the search index if size-based searching is intended; do not guess ingredients.
- **Sample fix:** const normalize = (s: string) => s.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();

### F04 — If I tap Silog, show me Silog.

- **Roles:** Clueless, Regular, Staff
- **Page/device:** /menu search + category chips; Chromium
- **Severity:** Medium
- **Type:** logic, usability
- **Steps:** Search “latte”; click Silog in the still-visible category bar.
- **Expected vs actual:** Expected: selecting a category navigates to visible matching content, or clearly changes/clears the filter. Actual: the URL becomes #silog, but there is no #silog element while the query is active.
- **Evidence:** [Dead search/category combination](qa-screenshots/search-latte-silog-chip.png); components/Menu.tsx:25, components/Menu.tsx:99.
- **What that person wants:** “If I tap Silog, show me Silog.”
- **Approach:** Choose an explicit interaction rule: clear the query before navigating, or only show categories with results. Update the active chip when results change.
- **Sample fix:** Chip action: clear query → render full list → scroll to selected section. Alternatively display a disabled category with zero results.

### F05 — Tell me what the marks mean and confirm the price I’ll actually pay.

- **Roles:** All customer roles, Staff, Owner
- **Page/device:** /menu List/card and A4 print; all tested engines
- **Severity:** High
- **Type:** content, logic
- **Steps:** Inspect Almond milk, Biscoff Crunch Latte, brewed tea headings and starred items in both views/print.
- **Expected vs actual:** Expected: owner-confirmed values and an understandable legend. Actual: data/display consistently show Almond milk 70; Biscoff Crunch Latte hot 160; tea Hot 12oz/16oz/22oz; unexplained asterisks. No currency/asterisk/“–” legend appears on the two printed pages. These are the brief’s known questions: their correctness is unverified, not established wrong by QA.
- **Evidence:** lib/menu.ts:18, lib/menu.ts:64, lib/menu.ts:69; [card](qa-screenshots/chromium-desktop-menu-card.png); [printed Drinks](qa-screenshots/printed-menu-1.png).
- **What that person wants:** “Tell me what the marks mean and confirm the price I’ll actually pay.”
- **Approach:** Obtain owner confirmation, then update the shared source and a concise legend in List/card/print. Keep unavailable size cells distinct from unknown prices. Do not change 70/160 or tea labels by guesswork.
- **Sample fix:** Copy template: “Prices in Philippine pesos (₱). – = size not offered. * = [owner-confirmed meaning].” Keep the asterisk explanation pending until confirmed.

### F06 — Send me to your actual door, with one address I can trust.

- **Roles:** Clueless, Regular, Staff, Owner
- **Page/device:** /visit and external Google Maps; desktop/phone
- **Severity:** High
- **Type:** content
- **Steps:** Read the address and “On Google Maps” line, then open Get directions.
- **Expected vs actual:** Expected: a verified route to the shop entrance and consistent owner-approved street wording. Actual: the page says Taguinod St.; the Maps line says Tagunon St. Directions uses plus code JPVG+G9 rather than a verified business place_id. Google Maps opens, but QA cannot confirm the physical entrance or correct spelling. Both call hrefs match the displayed number, whose real-world ownership was not verified.
- **Evidence:** [Visit map](qa-screenshots/visit-map-loaded.png); [directions](qa-screenshots/external-get-directions.png); lib/data.ts:4, lib/data.ts:10; components/Clock.tsx:36.
- **What that person wants:** “Send me to your actual door, with one address I can trust.”
- **Approach:** Owner verifies the entrance, Google listing, street spelling and telephone. Retain a tested destination only after confirmation; if a place_id is supplied, use it as the handoff requests. No pin was moved during QA.
- **Sample fix:** Text wireframe: [owner-approved address] · [Get directions to verified café entrance] · [confirmed phone].

### F07 — What am I collecting stamps for, and how many?

- **Roles:** Loyal, Clueless, Owner, Staff
- **Page/device:** /rewards; all sizes
- **Severity:** Medium
- **Type:** content, usability
- **Steps:** Open Rewards and read how to earn/redeem.
- **Expected vs actual:** Expected: enough confirmed benefit information to decide whether to collect stamps. Actual: one stamp per transaction and seven rules are shown, but the reward and stamp target must be requested at the counter. There is no online tracker; its absence is expected because it is not built yet.
- **Evidence:** [Rewards](qa-screenshots/chromium-phone-rewards-dark.png); app/rewards/page.tsx:8; lib/data.ts:45.
- **What that person wants:** “What am I collecting stamps for, and how many?”
- **Approach:** Add owner-confirmed physical-card benefit/threshold information. Clarify that online tracking is not currently available if future promotion could imply it. New digital stamp functionality, reward economics or a service would need **Owner approval needed**.
- **Sample fix:** Copy template: “Collect [confirmed number] stamps for [confirmed reward]. Use your physical card at the counter. Online stamp tracking is not available yet.”

### F08 — Show me food that looks worth ordering.

- **Roles:** Clueless, Staff, Owner, Designer
- **Page/device:** /menu food pop-ups, List thumbnails and Food print
- **Severity:** Medium
- **Type:** design, content
- **Steps:** Open Katsu Curry and other food rows; compare the enlarged image and printed Food page.
- **Expected vs actual:** Expected: clear, appetizing photos appropriate to the display size. Actual: food crops are visibly soft/pixelated in detail views and print. They load successfully; this is image quality, not a broken path. No claim about AI generation or authenticity is made.
- **Evidence:** [Katsu Curry detail](qa-screenshots/popup-katsu-curry.png); [Food print](qa-screenshots/printed-menu-2.png); app/globals.css:153.
- **What that person wants:** “Show me food that looks worth ordering.”
- **Approach:** Use higher-quality verified originals where available; otherwise reduce the display prominence instead of enlarging weak crops. A paid photoshoot, external image service or generated/redrawn replacement needs **Owner approval needed**.
- **Sample fix:** Image rule: keep a low-resolution food crop as a small thumbnail; do not present an enlarged detail hero until a suitable original exists.

### F09 — I need to see where the keyboard is.

- **Roles:** Keyboard users in all roles, Designer
- **Page/device:** /menu; light theme, keyboard
- **Severity:** Medium
- **Type:** accessibility
- **Steps:** Turn Lights on, Tab/Shift+Tab to the search field or a category link and inspect the outline.
- **Expected vs actual:** Expected: a clear indicator against its adjacent background. Actual: outline rgb(240,189,98) on body rgb(239,238,234) is approximately 1.49:1. This is below the 3:1 non-text contrast target. Text contrast checks passed; automated axe did not flag this focus-colour issue.
- **Evidence:** [Confirmed light focus](qa-screenshots/light-keyboard-focus-confirmed.png); app/globals.css:10.
- **What that person wants:** “I need to see where the keyboard is.”
- **Approach:** Use the existing high-contrast ink token for the light-theme focus ring, retaining the dark-theme ring as appropriate. Recheck against controls as well as page background.
- **Sample fix:** html.lit :focus-visible { outline-color: var(--ink); }

### F10 — Agree the identity and content order before polishing further.

- **Roles:** Owner, Designer, first-time customers
- **Page/device:** Home and global theme; all sizes
- **Severity:** Medium
- **Type:** design, content
- **Steps:** Compare the current page with HANDOFF §§1, 4 and its Home structure.
- **Expected vs actual:** Expected: a documented agreement on current brand/structure. Actual: default charcoal/gold and light neutral palette differ from oat/espresso/leaf; Home has craving links/wheel/special, while the Manila clock, board, baristas and visit details are on other pages. The wheel is an interactive lights easter egg rather than scroll-progress/back-to-top. Rewards is an added route. Lora/DM Sans, real room imagery and original logo do follow the reference.
- **Evidence:** [Current Home](qa-screenshots/chromium-desktop-home-dark.png); docs/HANDOFF.md §4; app/globals.css:1; components/Bicycle.tsx:38.
- **What that person wants:** “Agree the identity and content order before polishing further.”
- **Approach:** Treat these as explicit design-rule differences. Obtain a decision to keep the current version or align it with the handoff; do not silently assume either supersedes the other. **Owner approval needed** for palette/brand/page-structure changes.
- **Sample fix:** Decision record: Current dark/light direction [approved/pending]; Home content distribution [approved/pending]; wheel behavior [approved/pending]; Rewards route [approved/pending].

### F11 — Tell me if this printed menu leaves out pastries and beans.

- **Roles:** Staff, Clueless, Loyal, Owner
- **Page/device:** /menu Menu card and both A4 pages
- **Severity:** Medium
- **Type:** content, usability
- **Steps:** Compare the List’s Bakery/Coffee beans with Menu card, then print.
- **Expected vs actual:** Expected: an explicitly scoped card or full List/card parity. Actual: all 81 lib/menu.ts rows appear, but all 12 lib/data.ts bakery/bean items are omitted, including Tiramisu Cake shown as today’s special. lib/data.ts explains these are not on the printed boards, but the customer-facing view does not explain its narrower scope.
- **Evidence:** [Card](qa-screenshots/chromium-desktop-menu-card.png); components/MenuSheets.tsx:41; lib/data.ts:16.
- **What that person wants:** “Tell me if this printed menu leaves out pastries and beans.”
- **Approach:** Clarify that these are drinks/kitchen boards and direct readers to the live bakery/beans list. Adding pages or changing page structure requires **Owner approval needed**.
- **Sample fix:** Copy: “Drinks and kitchen menu card. For bakery, coffee beans and current availability, use List or ask at the counter.”

### F12 — Make the size headings easier to read across the counter.

- **Roles:** Staff, Clueless, Designer
- **Page/device:** A4 Drinks print
- **Severity:** Low
- **Type:** accessibility, design
- **Steps:** Print Menu card to A4 and inspect drink size labels at actual-size intent.
- **Expected vs actual:** Expected: small functional text remains comfortable to read. Actual: smallest size labels are about 7.125 pt, drink rows about 9.375 pt. The rendered pages fit with no text out of bounds, but the size labels are very small. A physical-paper legibility judgment remains unverified.
- **Evidence:** [Drinks print](qa-screenshots/printed-menu-1.png); app/globals.css:134.
- **What that person wants:** “Make the size headings easier to read across the counter.”
- **Approach:** Increase print size-label type and rebalance available whitespace; preserve two-page fit and rerun text-bound checks. A further page would be a structure change needing **Owner approval needed**.
- **Sample fix:** Start by testing print-only size labels at roughly 9 pt, then validate the actual A4 output; do not merely scale the whole card down.

### F13 — Are these available, or do I need to ask?

- **Roles:** Clueless, Regular, Staff, Owner
- **Page/device:** /menu bean pop-ups
- **Severity:** Medium
- **Type:** content, logic
- **Steps:** Open any of the three coffee bean items.
- **Expected vs actual:** Expected: consistent availability wording. Actual: “Quality coffee beans, available now.” appears with “Ask at the counter about today’s availability.” The page offers no dated inventory status to reconcile those claims. This does not prove stock is actually unavailable.
- **Evidence:** [Bean detail](qa-screenshots/popup-arabica-medium-price-to-confirm.png); lib/data.ts:37; components/Menu.tsx:159.
- **What that person wants:** “Are these available, or do I need to ask?”
- **Approach:** Remove the unconditional stock claim unless it has a maintained, verified status. Keep honest availability guidance; a live inventory service would need **Owner approval needed**.
- **Sample fix:** Copy: “Ask at the counter about the available roast and bag size.”

### F14 — Don’t congratulate me for something I didn’t do.

- **Roles:** Regular, Loyal, Designer
- **Page/device:** /cafe after header Lights switch
- **Severity:** Low
- **Type:** logic, content
- **Steps:** Without operating the bicycle, turn Lights on and open Our café.
- **Expected vs actual:** Expected: the hidden note accurately reflects the triggering action. Actual: it says “You pedalled the lights on” when only the switch was used. The wheel itself works via four clicks/taps, Enter and circular mouse drag.
- **Evidence:** [Switch-only message](qa-screenshots/cafe-secret-after-switch-only.png); components/Cafe.tsx:31; lib/data.ts:43.
- **What that person wants:** “Don’t congratulate me for something I didn’t do.”
- **Approach:** Keep an earned-wheel state separate from the lighting preference, or use action-neutral copy.
- **Sample fix:** Neutral copy: “The lights are on. This note was hiding in the dark.”

### F15 — Which town is this in?

- **Roles:** Clueless, Owner
- **Page/device:** Home; phone/desktop
- **Severity:** Medium
- **Type:** usability, content
- **Steps:** Open Home as a first-time visitor without opening Visit.
- **Expected vs actual:** Expected: immediate basic location orientation. Actual: the visible Home copy contains no Tuguegarao/Annafunan location or visit panel, so the first screen does not say where this café is. The logo and 24-hour status are clear.
- **Evidence:** [Home](qa-screenshots/chromium-phone-home-dark.png); components/Bicycle.tsx:38.
- **What that person wants:** “Which town is this in?”
- **Approach:** Add a short location line using confirmed facts. A larger Home restructure should be decided under F10.
- **Sample fix:** Copy using the user-confirmed facts: “Tuguegarao City · Open 24 hours.”

### F16 — What’s in that drink, in ordinary words?

- **Roles:** Clueless, Staff, Owner
- **Page/device:** /menu List; unfamiliar drink rows
- **Severity:** Medium
- **Type:** content, usability
- **Steps:** Read Good Shot Soymilk, España Latina or Machonut as someone unfamiliar with the names; try to open more information.
- **Expected vs actual:** Expected: an accessible explanation of what is being ordered. Actual: most drink rows are plain text with sizes/prices only and no pop-up or ingredient explanation. The Biscoff Matcha row and photographed food/bakery rows do open details, making information uneven. Ingredients/allergen suitability were not verified.
- **Evidence:** components/Menu.tsx:109; [Menu](qa-screenshots/chromium-desktop-menu.png); lib/menu.ts:17.
- **What that person wants:** “What’s in that drink, in ordinary words?”
- **Approach:** Collect short owner-confirmed descriptions and make them consistently available. Never infer allergens, caffeine or ingredients from a product name.
- **Sample fix:** Text wireframe: Machonut → [owner-confirmed plain-language description] → [existing size prices] → Ask about allergens.

### F17 — Give me one clear procedure so changing a price doesn’t leave the special inconsistent.

- **Roles:** Staff, Owner
- **Page/device:** README and maintenance workflow
- **Severity:** Medium
- **Type:** content, usability, logic
- **Steps:** Follow README’s direction to lib/data.ts to change a drink price; inspect the special and menu record.
- **Expected vs actual:** Expected: staff/maintainer instructions identify the correct source and avoid duplicate edits. Actual: README says lib/data.ts holds menu prices, but 81 drink/food rows live in lib/menu.ts. The special is independently stored as name/price in lib/data.ts and duplicated as a bakery item. No non-code editor exists, and a rebuild is required for this statically built app. This is upkeep effort, not a claim that an admin feature was promised.
- **Evidence:** README.md:7; lib/menu.ts:2; lib/data.ts:25; lib/data.ts:28.
- **What that person wants:** “Give me one clear procedure so changing a price doesn’t leave the special inconsistent.”
- **Approach:** Correct the maintenance guide, reference a menu-item ID for the special and document a rebuild/review step. A new admin page, CMS, dependency, paid service or hosting change needs **Owner approval needed**.
- **Sample fix:** Guide: drinks/kitchen → lib/menu.ts; bakery/beans/special → lib/data.ts; update referenced item once; npm run build; visually verify List/card/print.

### F18 — Tell me what the café/team photograph actually shows.

- **Roles:** Screen-reader users, Owner, Designer
- **Page/device:** /cafe galleries; all sizes
- **Severity:** Low
- **Type:** accessibility, content
- **Steps:** Select Behind the counter or Halloween and inspect image alternatives.
- **Expected vs actual:** Expected: concise alternatives conveying the photo, with decorative images intentionally empty. Actual: gallery alt text is the short caption (“At the counter”, “The crew”, “The shelves”), which supplies little visual context. Alt attributes exist; decorative photos inside already-named menu buttons are correctly empty and were not treated as missing labels.
- **Evidence:** components/Cafe.tsx:24; [Behind the counter](qa-screenshots/cafe-tab-behind-the-counter.png).
- **What that person wants:** “Tell me what the café/team photograph actually shows.”
- **Approach:** Give gallery images separate descriptive alt text while keeping the visible captions brief. Confirm permission for identifiable people before publication; permission status is unverified.
- **Sample fix:** Example for the observed barista portrait: alt="Two baristas standing behind the café counter"; caption="At the counter".

## Logic, print and menu reconciliation

**All 81 lib/menu.ts rows across 12 groups matched the browser List and Menu card, including star flags, every size and every price/null cell.** All 25 food pop-up prices and both Biscoff Matcha variant prices matched their rows. The PDF contains the same 81 rows; its two pages were rendered and inspected. The existing docs/Franciscos menu.pdf has the same extracted text as the generated print, so it is not independent proof of the business’s current prices.

A dash below means the source’s **size not offered**, not an unknown bakery/bean price. Size order is given in each group heading. Values are copied from the project for comparison only; this report does not certify them as owner-confirmed. The status column covers source → List → Menu card; final PDF text verification is recorded below.

### Coffee — Hot 12oz / Iced 16oz / Iced 22oz

| Item | Source values, in size order | List / card |
|---|---|---|
| Good Shot Soymilk * | – / 220 / 240 | Match |
| Biscoff Crunch Latte * | 160 / 190 / 220 | Match |
| Seasalt Cloud Latte * | – / 190 / 220 | Match |
| Brown Sugar Oat Milk * | – / 220 / 240 | Match |
| España Latina * | 150 / 160 / 170 | Match |
| Brewed Coffee | 100 / 115 / 130 | Match |
| Americano | 100 / 110 / 120 | Match |
| Cappuccino | 135 / 150 / 160 | Match |
| Café Latte | 135 / 150 / 160 | Match |
| Vanilla Latte | 150 / 160 / 170 | Match |
| Caramel Latte | 140 / 150 / 160 | Match |
| Caramel Macchiato | 150 / 160 / 170 | Match |
| Salted Caramel Latte | 150 / 160 / 170 | Match |
| Hazelnut Latte | 135 / 150 / 160 | Match |
| Mocha Hazelnut Latte | 150 / 160 / 170 | Match |
| Chocolate Latte | 150 / 160 / 170 | Match |
| White Chocolate Latte | 150 / 160 / 170 | Match |

### Non-coffee — Hot 12oz / Iced 16oz / Iced 22oz

| Item | Source values, in size order | List / card |
|---|---|---|
| Francisco’s Hot Chocolate | 160 / 170 / 180 | Match |
| Ube Hazelnut Latte * | – / 190 / 200 | Match |
| Purple Velvet Latte | – / 190 / 200 | Match |
| Midnight Ube Brew | – / 220 / 240 | Match |
| Choco Moo | – / 160 / 195 | Match |

### Matcha — Hot 12oz / Iced 16oz / Iced 22oz

| Item | Source values, in size order | List / card |
|---|---|---|
| Salted Cream Matcha * | – / 220 / 240 | Match |
| Machonut * | – / 200 / 220 | Match |
| Biscoff Matcha * | – / 220 / 240 | Match |
| Dirty Matcha | 180 / 190 / 210 | Match |
| Matcha Latte | 170 / 180 / 190 | Match |
| Strawberry Matcha | – / 180 / 190 | Match |
| Blueberry Matcha | – / 180 / 190 | Match |

### Frappe — 16oz / 22oz

| Item | Source values, in size order | List / card |
|---|---|---|
| Biscoff Frappe * | 200 / 220 | Match |
| Seasalt Ube Frappe * | 220 / 240 | Match |
| Berry Lychee Frappe * | 190 / 210 | Match |
| Strawberry Frappe | 180 / 200 | Match |
| Mango Frappe | 180 / 200 | Match |
| Blueberry Frappe | 180 / 200 | Match |
| Matcha Frappe | 180 / 200 | Match |

### Refreshers — Iced 22oz

| Item | Source values, in size order | List / card |
|---|---|---|
| Blue Ocean Cloud * | 150 | Match |
| Lemonade Cucumber * | 150 | Match |
| Strawberry Lemonade with Peppermint * | 150 | Match |
| Lychee Lemonade | 150 | Match |
| Blueberry Lemonade | 150 | Match |
| Mango Lemonade | 150 | Match |

### Brewed tea — Hot 12oz / Hot 16oz / Hot 22oz

| Item | Source values, in size order | List / card |
|---|---|---|
| Chamomile Tea | 155 / 165 / 175 | Match |
| English Breakfast Tea | 155 / 165 / 175 | Match |

### Add-ons — Add

| Item | Source values, in size order | List / card |
|---|---|---|
| Espresso | 30 | Match |
| Almond milk | 70 | Match |
| Oat milk | 60 | Match |
| Soy milk | 45 | Match |
| Non-fat milk | 30 | Match |
| Whole milk | 30 | Match |
| Cold foam | 40 | Match |
| Syrup | 30 | Match |
| Sauce | 45 | Match |
| Mango pearl | 20 | Match |
| Lychee pearl | 20 | Match |
| Strawberry pearl | 20 | Match |

### Rice meals — Price

| Item | Source values, in size order | List / card |
|---|---|---|
| Katsu Curry | 250 | Match |
| Chicken Teriyaki | 250 | Match |
| Beef Gyudon | 250 | Match |
| Beef Salpicao | 250 | Match |
| Chicken Ala King | 230 | Match |
| Spam and Egg | 230 | Match |

### Silog — Price

| Item | Source values, in size order | List / card |
|---|---|---|
| Tapsilog | 200 | Match |
| Hotsilog | 200 | Match |
| Chicksilog | 200 | Match |
| Corned Beef Silog | 220 | Match |
| Embotido Silog | 220 | Match |
| Hungarian Silog | 230 | Match |
| Bacsilog | 230 | Match |

### Pasta — Price

| Item | Source values, in size order | List / card |
|---|---|---|
| Spaghetti | 180 | Match |
| Truffle Pasta | 180 | Match |
| Chicken Alfredo | 200 | Match |

### Soup and salad — Price

| Item | Source values, in size order | List / card |
|---|---|---|
| Crab and Corn Soup | 150 | Match |
| Mushroom Soup | 150 | Match |
| Caesar Salad | 150 | Match |

### To share — Price

| Item | Source values, in size order | List / card |
|---|---|---|
| Fries | 150 | Match |
| Salted Egg Wings | 180 | Match |
| Nachos | 200 | Match |
| The Club | 200 | Match |
| Chicken Poppers | 220 | Match |
| Fish and Chips | 250 | Match |

### Bakery and beans (separate lib/data.ts records)

| Item | List | Pop-up | Card/print |
|---|---|---|---|
| Tiramisu Cake | ₱250 | ₱250 | Omitted (F11) |
| Knafeh Pistachio Croissant | Price to confirm | Price to confirm | Omitted (F11) |
| Knafeh Biscoff Croissant | Price to confirm | Price to confirm | Omitted (F11) |
| Cookies & Cream Croissant | Price to confirm | Price to confirm | Omitted (F11) |
| Purple croissant | Price to confirm | Price to confirm | Omitted (F11) |
| Classic Cinnamon Roll | Price to confirm | Price to confirm | Omitted (F11) |
| Matcha Chunkie Cookies | Price to confirm | Unknown-price line missing (F02) | Omitted (F11) |
| Carrot Muffin with Cream Cheese | Price to confirm | Unknown-price line missing (F02) | Omitted (F11) |
| Chocolate crinkles | Price to confirm | Price to confirm | Omitted (F11) |
| Arabica Medium | Price to confirm | Unknown-price line missing (F02) | Omitted (F11) |
| Arabica Dark | Price to confirm | Unknown-price line missing (F02) | Omitted (F11) |
| Gingoog beans | Price to confirm | Unknown-price line missing (F02) | Omitted (F11) |

### Special, time and content logic

- Home special: **Tiramisu Cake, ₱250**, matching the separate bakery record today; its one-tap link reaches Bakery. The value is stored twice and is not dated or backed by live stock. Actual current availability remains unverified.
- Unknown prices: eleven bakery/bean records are null; List labels them “Price to confirm”. Five described-item pop-ups omit the line (F02).
- Controlled browser clocks, with the browser timezone deliberately set to America/New_York: **2026-12-03 23:15 UTC → 7:15 AM Manila, day photo**; **2026-12-04 15:15 UTC → 11:15 PM Manila, evening photo**. Both passed. The user-confirmed 24-hour text stays consistent.
- Regular search works case-insensitively and trims whitespace. “latte” returned 13 board rows, “silog” 7, “rice” 6, “croissant” 4 cards and “almond” 1. A nonsense query has a calm empty state. See F03/F04 for observed gaps.
- All 14 category targets work without a query; the active chip follows the section. /menu#silog remained positioned below the sticky bar after refresh. Back/forward worked on the explicitly retested route sequence.
- Cafe shows six Halloween photographs behind its tab in December. This is tucked into Our café, consistent with the handoff’s off-season fallback; it was not treated as an inappropriate automatic October landing page.
- Both street spellings and all three named price/tea questions are recorded under F05/F06; none was guessed or “corrected”.

## Coverage and evidence

| Check | Observed result |
|---|---|
| Routes and status | /, /menu, /cafe, /rewards, /visit = 200; wrong URL = genuine HTTP 404 with mouthless mascot and working menu return |
| Visible images / horizontal page scroll | No broken visible images or page-level horizontal overflow in 246 matrix states. Card zoom intentionally scrolls inside its paper container. |
| Tap targets | No visible app anchor/button/input below 44×44 CSS px in the measured matrix. Third-party map controls and operating-system UI were not included. |
| Automated accessibility | axe WCAG 2 A/AA, 2.1 AA, 2.2 AA checks: no reported violations in the light/dark route matrix. This does not replace the manual focus finding or a screen-reader pass. |
| Keyboard | Focus order follows header → view controls → search → chips → item buttons. Focus is styled; light-theme contrast needs F09. Drawer and item Close/Esc work; drawer returns focus to Open navigation. Intro background focus fails F01. |
| Lights | On/off/refresh persistence passed. Actual switches worked in all three engines; the full matrix additionally set each theme explicitly for repeatable screenshots. |
| Bicycle | Four mouse clicks, four touch taps, Enter activation and circular mouse drag all lit the room. Switching on without pedalling reveals an inaccurate café note (F14). |
| Intro | Chromium and Firefox played the 2.4-second clip. WebKit follow-up captured loadedmetadata/loadeddata and ended at 2.4 seconds. Skip/Esc and session suppression worked. Reduced motion used a still, with no video element. |
| Motion | Page entrances, state transitions and native modal transitions rendered; reduced-motion route captures remained visible. One small residual issue: the Lights knob’s ::after retains a 0.25-second transition under reduced motion because the override omits ::after (app/globals.css:186). This is low-impact; include *::after in the existing override. |
| Touch / landscape | Emulated phone taps and wheel activation passed. Menu-card touch panning reached scrollLeft 115 while keeping zoom active. Landscape drawer content scrolls; Lights is reachable after scrolling. |
| Look closer / views | Whole-page fitting and zoom/pan worked in all engines/sizes. List returned correctly after allowing the state transition to complete. |
| Print | Actual Print button dispatch was confirmed; Chromium print-to-PDF generated two A4 pages. Both were rendered and inspected. No cut-off text detected; small labels need F12. [Drinks](qa-screenshots/printed-menu-1.png), [Food](qa-screenshots/printed-menu-2.png). |
| External links | Google directions and the café Facebook page opened; both telephone click targets matched the displayed number. The map rendered. No actual call or Facebook message was sent. |
| 200% | Native Ctrl+= did not change headless viewport/DPR. CSS zoom 2 was checked on all routes with no page overflow. This is an approximation, **not verified browser-UI zoom**. |
| Slow 3G | Chromium, cold contexts, 400 ms latency and 50,000 B/s down/up, localhost origin. Home: DCL 1.35 s, load 9.64 s, sampled LCP 3.71 s, CLS 0.0039, transferred ~412 KB at checkpoint; intro still visible at 10.35 s. Menu: DCL 1.21 s, load 7.83 s, sampled LCP 1.48 s, CLS 0.0019, ~332 KB at checkpoint. These are single-run lab samples, not field Core Web Vitals or full-menu totals. |

### Console and request classification

Clean browser passes had no unhandled application exceptions or failed local requests. A recurring **unused /mascot.webp preload warning** appeared in all three engines; investigate before launch, but no broken user interaction was established from it. Wrong-URL 404 console/network entries are expected.

Some matrix logs contained cross-origin postMessage/fullscreen messages from automated iframe accessibility probing, plus aborted map/prefetch requests during rapid route changes. Clean retests without the auditor rendered the map and had no unhandled exceptions or failed requests. Those test-generated/cancelled entries are not presented as confirmed site defects. Third-party map internals are outside the app’s control.

Image delivery uses local WebP/srcset and self-hosted fonts. No image-path failures were found. The slow-3G samples include transferred image resources; they do not establish a published-site speed budget. The food-quality issue is visual resolution, not excessive image weight. A single image’s decoded dimensions/naturalWidth are not used as proof of source quality because srcset density affects that property.

## Launch and approval notes

- **Confirmed intentional:** concept-preview footer and noindex/nofollow. Do not remove them as a QA “fix”.
- **Owner confirmation still needed:** known menu questions/asterisks; map entrance/street spelling; telephone ownership; special availability/update owner; reward and stamp target; permission to publish identifiable people. These are unverified, not accusations of inaccurate pricing or missing consent.
- **SEO:** descriptive page titles/description and local icon exist. No Open Graph share-image declaration or canonical URL was found in the inspected layout metadata. Before a real launch, choose a permitted share photo and verify the real domain; the current preview is intentionally non-indexable.
- **Hosting:** no deployed environment, domain, HTTPS configuration, analytics or backend/store service was provided or changed. Local production success does not establish deployment readiness.
- **Owner approval needed:** any new dependency/service/cost, paid/generated/redrawn imagery, CMS/admin/stamp-card implementation, hosting change, or change to the brand/page structure. Report snippets are illustrative only; no approval-dependent change was made.

## What could not be tested, and why

- **Physical devices / Safari:** Playwright engines ran on Windows. WebKit is not a test on an actual iPhone or macOS Safari; touch was emulated, not a human finger on a real phone. Firefox/WebKit did not receive the entire touch/slow-3G/zoom Cartesian combination.
- **True 200% browser zoom:** headless browser shortcut attempts left width and devicePixelRatio unchanged. CSS zoom/reflow approximation passed; native zoom still needs a desktop-browser check.
- **Physical printer output:** both A4 PDFs were generated/rendered, but paper, printer margins/ink and real-world readability were not available. Firefox/WebKit native print dialogs were not validated; Chromium PDF output is the print evidence.
- **All third-party map controls / telephony:** app links were clicked, the map rendered and directions/Facebook opened; route accuracy at the physical entrance, real call completion, third-party map control accessibility and Facebook ownership/admin access were not verified.
- **Business truth:** no owner-confirmed current price list, explanation of the listed open questions, exact pin confirmation, reward thresholds or image releases was supplied. Project data/PDF agreement alone cannot settle those questions.
- **Screen readers and field performance:** no NVDA/VoiceOver listening pass, actual carrier network, published HTTPS host or multi-run production performance study. Contrast/tap/alt checks are not a full accessibility certification.
- **Digital stamp card and staff editor:** not built; no earn/redeem transaction, stored account, inventory synchronization or non-code update workflow exists to exercise. No missing backend behavior has been invented.
- Screenshots captured with animations disabled are static evidence; separate runtime checks covered playback/state changes. Not every one of the 246 matrix screenshots was individually examined at full size; representative desktop, phone, small-phone, landscape, gallery, modal and both print renders were visually inspected, with the entire matrix checked for layout/image/control measurements.

Source-integrity verification and final PDF row reconciliation are recorded in the final completion note below.

## Final completion note

- **PDF reconciliation complete:** all **81/81** named rows and their ordered price cells were matched against the actual generated PDF, with **zero mismatches**. Both A4 pages contain no text outside page bounds.
- **Source integrity:** all **32** application/configuration/documentation files in the post-build baseline retain identical SHA-256 hashes after testing. The pre-existing Git modifications/untracked source files remain as found. Final Git status adds only `docs/QA-report.md` and `docs/qa-screenshots/` to that baseline. No source files were edited by QA; no commit or push was performed. npm/build/typecheck generated their normal dependency/build state as explicitly requested.
- **Exit controls retested:** Skip and Escape each dismissed the intro in Chromium, Firefox and WebKit. WebKit video loaded and emitted ended at 2.4 seconds; its early zero-width sample was a loading state, not a confirmed playback defect.
- **Evidence validation:** 312 PNG screenshots/renders are saved under `docs/qa-screenshots/`; every screenshot link in this report resolves. Representative contact-sheet inspection and both full print renders were completed.
- This report was saved incrementally after its summary, each role pass, each finding and the final checks. No requested fixes were applied.
