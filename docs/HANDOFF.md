# HANDOFF: Francisco's Coffee House website

For the next builder chat. Read this whole file before you write any code.
The owner of this project (the person giving you this file) does all git. **Never commit or push.**

This file passes on the **skills** behind a previous café site we built (Black Bear Kitchen + Coffee, Isabela) **without its look**. Francisco's must feel like a completely different place. If anything you make would look at home on the Black Bear site, redo it.

---

## 1. What's in the folder now

```
index.html                 starter one-page draft (~8KB), a reference only
docs/brand-guide.html      mobile brand guide: palette, type, art direction, pages
docs/photo-placement.txt   47 expected photos and their filenames (NOT in the folder yet)
assets/motion/bicycle-forward.mp4   2.4s bicycle loader
assets/motion/bicycle-still.png     still frame (reduced motion)
README.txt
```

**Known facts** (from the brand guide and starter draft; confirm before showing them as final):
- Single café: **Taguinod St., Annafunan East, Tuguegarao City**. Phone on a poster: **0927 924 6006** (to confirm).
- Shop tagline on the wall: **"A Good Taste Of Palpitation"**.
- The room: a **bicycle mounted on a stone wall** above the lounge sofas, a **neon clock** (photographed by day and in the evening), floating shelves with vases, a lantern with beans, a counter with seating, and a **handwritten message board**.
- Menu groups: Drinks (Biscoff Matcha, Salted Caramel Latte, iced matcha, layered latte), Bakery (Knafeh Pistachio / Biscoff croissants, Cookies & Cream croissant, purple croissant, matcha cookies, carrot muffins, chocolate crinkles, Classic Cinnamon Roll), Rice bowls, Pasta, Sandwiches & sides, **Coffee beans (Arabica Medium / Dark, Gingoog bags)**.
- Seasonal: a Halloween crew photo series. Promo posters: matcha croissant, tiramisu.
- Brand guide palette: Oat `#FAF6EE`, Espresso `#492D19`, Ink `#30261F`, Stone `#DFD4C4`, Leaf `#536046`. Type: **Lora** (headlines) + **DM Sans** (UI, prices). Script only for the signature logo.
- Seven logo marks are *described* (combination, wordmark, FCH lettermark, cup pictorial, steam abstract, mouthless mascot, circular emblem). Check whether the files exist before you design around them.

**Prices, hours, phone and map pin are NOT confirmed.** Use `null` and show "to confirm". Never invent them.

---

## 2. Skills to carry over (how we worked, not what it looked like)

**Process**
1. **Assets first.** Rename and sort every photo by subject. Mark each one as *clean photo*, *photo + small label* or *graphic with text baked in*. Use clean photos for full-bleed areas and text posters only as cards.
2. **Data file as the source of truth.** All menu items, prices, hours and the address live in one file (`lib/data.ts` or `data.js`). Copy them by hand from their real menu or posters. Anything unknown stays `null` and the UI shows "to confirm".
3. **An image pipeline.** Resize to roughly 480/960/1600 WebP and write a manifest with width, height and dominant color. Use explicit dimensions and lazy loading everywhere except the hero.
4. **Build in stages:** tokens, then layout, then content, then motion last.
5. **QA on a production build** at **390×844 and 1440×900**: no console errors, no horizontal scroll, tap targets of at least 44px, reduced motion fully visible, every link doing something. Look at the screenshots, not only pass/fail.
6. **Honest preview.** One small "Concept preview" note on the page. No pitch language on customer pages (never write "pictured in your post" or "for the pitch"). Explanations go on a separate `/pitch` page.

**Craft that made it feel premium**
- **Take the identity from the place itself.** Black Bear's came from their banner art and posts. Francisco's must come from **the room**: the bicycle wall, the stone, the neon clock, the message board, the spotlights.
- One motion easing family, transform and opacity only, a strong **opening moment**, a `prefers-reduced-motion` path, and no scroll-jacking in menus or sheets.
- **Small labels with wide letter-spacing** as the house signal, and a type scale with fluid `clamp()` sizes.
- Menu UX that people praised: search, category chips that track the scroll, an item details sheet, a calm empty state, and a clear price layout.
- "Open now" computed in **Asia/Manila** time, client-side after mount.
- Visit panel: today's hours, Call, Directions (Google Maps with the shop's `place_id`, so the route goes to the door, not the town center).
- Map pins must be the **exact shop location** (we got this wrong once by using town centers).
- **Stop and ask** before important decisions (section 6).

---

## 3. Don't copy from Black Bear (hard list)

Don't use any of these on Francisco's:
- Orange + forest green palette, tan menu boards, cream doodles on dark
- **Archivo extended wordmark**, IBM Plex Mono menu lists with dotted leaders, Yellowtail / retro stacked-shadow titles, Caveat handwriting labels
- Illustrated camp-scene hero, animated mascot walking, steam over cups
- Hand-drawn doodle rings and arrows that "pen in" around food photos
- Starburst ₱ price stamps, diamond-tile borders, speech-bubble map pins, schematic "trail" map
- Preloader with a badge and a counter, a horizontal series card rail, ticker marquee band
- A bottom pill bar with Menu / Camps / Call
- The words "campsite", "camp", "trail" and "bear"-style naming

If you need a pattern that serves the same purpose (for example a visit panel), **solve it differently** for this brand.

---

## 4. The new design angle: "Slow Ride"

Francisco's is a **single, quiet, warm room** in Tuguegarao, unlike Black Bear, which is a loud, outdoorsy chain. The brand guide is bookish (Lora, oat paper, espresso). The signature object is the **bicycle on the stone wall**. So the concept is:

> **A slow ride into Francisco's.** The site feels like cycling up to the café, parking the bike, and settling in. It's calm, tactile and time-aware. It's editorial rather than playful.

### Visual language
- **Paper and stone:** oat paper background, with a very subtle stone texture (CSS noise or SVG `feTurbulence`, never heavy) in Stone `#DFD4C4` for the "wall" sections.
- **Spotlight light:** soft radial warm light pools (CSS radial gradients) that echo the café's ceiling spotlights over photos and headlines. Light, not color, is the decoration.
- **Typography:** **Lora** for headlines, including an *italic* for an editorial voice, and **DM Sans** for everything functional. No other fonts. The signature script lives only in the logo.
- **Line work:** thin single-weight **bicycle line drawings** (spokes, chain, handlebars) as the only illustration system. Use them as dividers, loaders, icons and progress. Draw these originally; base them on their bicycle still, never trace other brands.
- **Photo treatment:** generous oat margins, gentle 6px corners (per the guide), **no** rotated polaroids. Captions in small DM Sans, like a gallery label.
- **Color discipline:** oat page, espresso for primary buttons, ink for text, leaf for links, stone for dividers. That's two strong colors per screen at most.

### Signature ideas (build the top 3 first; the rest are optional)
1. **Wheel progress.** A small bicycle wheel in the corner rotates as you scroll (the spokes turn with scroll speed). It doubles as a "back to top" button. It's simple, unique, and tied to the shop.
2. **Neon clock: time-aware café.** Their neon clock appears in day and evening photos. The hero picks the **day or evening photo by Manila time**, with a matching light shift (cooler daylight vs. a warm evening glow), and shows the real current time in a neon-style readout next to "Open now · until X". (This is the time-of-day idea we postponed on Black Bear; it belongs here because of their real clock.)
3. **Message board.** A "From the board" section styled like their handwritten message board. Staff could post a daily note ("Knafeh croissants are back at 3 PM"). Start with sample notes stored locally, labelled as samples.
4. **The pastry case.** The bakery menu laid out like the glass counter: a horizontal shelf with soft glass reflection, where tapping a pastry lifts it out into a detail sheet. It's a different interaction from Black Bear's boards.
5. **Bean bag cards.** Coffee beans presented like their real bags (Arabica Medium, Dark, Gingoog), showing roast level as a simple slider-style bar, with a "Ask the barista for a bag" CTA. No online payments.
6. **Pairing picker.** "Coffee + something sweet": choose a drink, and the site suggests a pastry from the house pairings (the Biscoff Matcha + Classic Cinnamon Roll feature already exists in the guide).
7. **"Palpitation" moment.** The tagline "A Good Taste Of Palpitation" gets one playful touch: a heartbeat-style pulse on a single line or the CTA, used **once**.
8. **Ride-in opening.** Use the existing `bicycle-forward.mp4` (2.4s) as a one-time opening per session. It must be skippable and never block content. Under reduced motion, show `bicycle-still.png`.
9. **Halloween gallery** as a seasonal page that appears only in October (date-gated), otherwise tucked into "Our café".

### Page structure (from the brand guide, kept short)
- **Home:** header with the original logo, then the bicycle-wall lounge photo, the neon-clock open status, three category doors (Drinks, Bakery, Rice bowls), the featured pairing, the baristas, the message board, and the visit panel.
- **Menu:** anchored categories (Drinks, Bakery, Rice bowls, Pasta, Sandwiches & sides, Coffee beans), with search, a pastry case and a details sheet.
- **Our café:** "Behind the counter" barista portrait, the message board, the "A Good Taste Of Palpitation" wall, and the seasonal gallery.
- **Visit:** address, today's hours, Call, Directions with the exact pin, a small map, and the parking/bike note if true.
- **404:** the mouthless mascot (if the file exists) with a route back to the menu.
- Optional later: `/pitch` (explanations for the owner) and `/admin` (local-only demo: message board notes, sold-out pastries, hours).

---

## 5. Tech defaults (change only with a reason)

- **Default:** Next.js App Router + one handwritten CSS file + `@fontsource` (Lora, DM Sans) + GSAP (ScrollTrigger) + Lenis, deployed on Vercel. A single café could also be plain HTML/CSS/JS. Choose Next only if you add `/menu`, `/visit`, `/admin`.
- `robots: noindex` until the owner approves.
- No Tailwind or UI kits. No `next/image` hotlinking. No emoji in the UI (use inline SVG icons).
- Native `<select>` and date inputs are not allowed in finished UI. Build matching custom ones.
- Use `localStorage` only for any demo state, and seed it with sample data dated relative to today, clearly labelled as samples.

---

## 6. Stop and ask (important decisions)

Ask the owner first, in one message with 2–3 options and your recommendation, if a decision:
- Changes the brand guide (palette, fonts, logo use) or the page structure
- Adds a dependency, service, account, API key or monthly cost
- Shows something as fact that isn't confirmed (prices, hours, pin, phone)
- Uses AI-generated or redrawn versions of their art or photos (on Black Bear we did, and it had to be disclosed)
- Can't easily be undone

Small things (spacing, hover states, bug fixes in the same style) don't need asking. List them in the handover.

### Questions still open (ask the owner early)
1. Is this a pitch prototype (before they agree) or a confirmed project?
2. Where are the 47 photos and the original logo? The folder doesn't have them yet.
3. Do the seven alternate logo marks exist as files?
4. Confirmed hours, phone and exact Google Maps listing (for the pin and `place_id`)?
5. Real menu prices: is there a menu board or price list?
6. The story: who is Francisco, what's the bicycle's story, and are the beans their own roast?
7. Main goal: foot traffic, pastry pre-orders, bean sales, or a study/work spot?

---

## 7. Handing to QA (Claude)

Before you hand over:
- [ ] Clean production build (paste the last 15 lines) and type-check if using TypeScript
- [ ] No console errors
- [ ] Screenshots at 390×844 and 1440×900 of every page, plus open sheets and modals
- [ ] The same with reduced motion on
- [ ] No horizontal scroll
- [ ] Tap targets of at least 44px
- [ ] A list of changed files and why
- [ ] Every placeholder and unconfirmed fact listed
- [ ] A one-paragraph explanation of **how the design differs from Black Bear**, checked against section 3

QA will reject anything that reuses a section 3 pattern, invents facts, or makes an important decision without asking.

## Later changes by the owner (4 Dec 2026, these replace anything above that conflicts)

- Charcoal and light grey replace the oat and brown backgrounds.
- Home opens with the craving links, the bicycle wheel (lights easter egg) and the special of the day.
- Separate pages: Menu, Our cafe, Rewards, Visit. The logo hangs as a sign in the header.
- This is a prototype that shows how the site should look.
