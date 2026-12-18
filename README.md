# UPCYCLE Brews & Bites — Web Menu

A React + TypeScript + Vite website for UPCYCLE Brews & Bites, a rotating-location food truck.
Recreates the design handoff prototype (`design_handoff_upcycle_kitchen/`) as a real, buildable
web app: browsable/filterable menu with dietary tags and drink pairings, a Sips & Cans menu, a
Casual Catering quote calculator (food packages + bar service + add-ons), and an events schedule
with recurrence rules, per-event locations, and RSVP links.

## Getting started

```bash
npm install
npm run dev       # start the dev server
npm run build     # type-check + production build
npm run preview   # preview the production build
```

## Project structure

- `src/data.ts` — all static content and pricing/business-logic constants (menu items, sips,
  catering packages, bar tiers, add-ons, banner slides, holidays, recurring events, booking-fee
  formula). The `MENU` array here is now only a fallback — see `src/useMenu.ts`.
- `src/useMenu.ts` — fetches the published menu from `upcycle-ops`'s public API
  (`DASHBOARD_MENU_API_URL`, GET `/api/public/menu`) and falls back to the static `MENU` array in
  `data.ts` if that's blank or the fetch fails. `upcycle-ops` is the source of truth for menu
  price/tags/pairing copy now; it's also where "Publish" pushes the item to Square's catalog.
- `src/quote.ts` — pure functions computing the live catering quote (booking fees, per-guest costs,
  bar service, tip jar — used for the business's own mailto: fallback only, never shown to the
  customer), plus `submitQuotePdf` which POSTs the selections (no pricing) to the
  [upcycle-ops](https://github.com/upcycle-center/upcycle-brews-bites-dashboard) Comm Log intake
  endpoint, the business's internal dashboard.
- `src/calendar.ts` — pure functions building the month calendar grid, applying the recurrence rules
  (weekly recurring events, Mon/Tue closures, Wednesday retail-only day, holiday badges, and the
  manual override table).
- `src/components/` — one component per page section (Header, Hero, PromoBanner, MenuSection,
  SipsSection, CateringSection, ChefSection, Footer).
- `google-apps-script/` — **retired**: the original email backend for "Request This Quote", before
  the Comm Log existed. Left in place for reference; no longer called by the site.

## Notes for production

- The "Request This Quote" button POSTs the guest count and selected packages/bar/add-ons (no
  pricing) to `upcycle-ops`'s Comm Log, which emails the business via Resend and lets staff work
  the lead and quote it by hand. Until `COMM_LOG_INTAKE_URL` in `src/data.ts` is filled in with a
  deployed Vercel URL, it falls back to a `mailto:` link with the full pricing breakdown pre-filled
  for the business (today's default; nothing breaks either way).
- The footer newsletter signup works the same way: posts to `upcycle-ops`'s
  `NEWSLETTER_INTAKE_URL` once configured, falling back to the Brevo-hosted iframe
  (`NEWSLETTER_FORM_URL`) until then.
- The menu section reads live from `upcycle-ops` once `DASHBOARD_MENU_API_URL` is filled in —
  only items marked "Published" there (with a price set) show up; everything else still falls
  back to the hardcoded `MENU` array in `data.ts`.
- Calendar/RSVP currently link out to Eventbrite; a real backend for booking/RSVP management is out
  of scope here.
- Menu items and calendar rules live in `src/data.ts` as static config — move this into a CMS or
  database (or the `upcycle-ops` dashboard) so the client can edit content without a code deploy.
