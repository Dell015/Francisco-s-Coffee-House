# Francisco's Coffee House (concept preview)

    npm install
    npm run dev        # http://localhost:3000
    npm run build      # production build

- `lib/menu.ts`: drink and kitchen prices (the website list and the printed card both read it).
- `lib/data.ts`: pastries, coffee beans, today's special, hours, phone, map link. `null` shows as "to confirm". If the special is also a pastry (Tiramisu Cake), change its price in both places in this file.
- After a price change: `npm run build`, then check the Menu page, the menu card (link at the bottom of it) and the print preview.
- `assets/`: original photos and logos. After changing them run `npm run images` (needs Python and Pillow).
- `app/`, `components/`: pages and parts. `public/`: generated web images.
- `docs/`: handoff and brand guide. `reference/`: earlier drafts, not used by the site.

The site is set to noindex until the owner approves it. This chat never commits or pushes.
