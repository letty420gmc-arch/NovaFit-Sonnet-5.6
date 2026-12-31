# Cook ledger: NovaFit

Copy this to `cook/ROUNDS.md` at the start of a run. Keep the header current. Add one round entry per round, newest at the bottom. Label every number as measured or eyeballed.

Started: 2026-12-25 22:04 UTC
Time: floor 8h | cap none
Bar: 9/10 on composition, light, color, typography, detail, motion
Calibration offset: none yet
Usage: [5h window], about 20% per hour, never 100%
Gate: stills approved [no] | final render [not started]
Best so far: round [N], `cook/stills/r[NN]/`, [commit or snapshot]

## Decisions

- Spanish with Bolivian voseo, because the franchise writes that way.
- No trainers section or reviews, because none are published and nothing gets invented.
- Seven branches; El Trillo left the chain, an unconfirmed Cotoca listing is excluded.
- Saturday hours for Doble Via shown as 08-16 (newer sources; one old footer says 09-17).
- Christmas promo hides itself after 2026-12-26.
- Join form opens WhatsApp for the chosen branch; no server, nothing stored.

## User feedback inbox

- - "Keep it public"
- "on the homepage, you can't really see the logo fully, so make sure you fix that." Closed, round 12: monogram was cropped at the bottom; re-traced whole (stills r12 hero).
- "I'm not seeing an AI receptionist. I need to have an AI receptionist that knows everything regarding the branches, opening hours, prices, promos, disciplines" Built, round 12. Keyless answers work; Claude answers need billing enabled (open).
- "I would love to also have an English-to-Spanish language toggle." Closed, round 12 (stills r12 *-en).
- "The design is pretty good. I would love to see more animations" Added, round 12; motion not judged on real devices (open).
- "Where it says \"train near your house,\" feel free to add the Google Maps original one, and make sure you use original images." Closed, round 12: Google Maps embed; only NovaFit's own photos.
- "On the footer, make sure you also add the social media, perhaps have a WhatsApp funnel where you can talk to your nearest branch as well." Closed, round 12.

---

## Round 01
Build of the full page. Own review only: broken price grid, clipped map labels, captions in footage, sideways scroll.

## Round 02
Fixed round 01 faults. Critics (2, same model, zero context), eyeballed: about 6/10 overall. Desktop critic per shot comp 5-6, light 3-6.

## Round 03-05
Solid header, hero rebuilt with copy on black, color discipline tiles, clearer map, mobile tabs and promo, clean footage frames.
Critic (1, fresh) on round 05, eyeballed: 5.8/10 overall. Bar of 9 NOT met.
Measured: no horizontal overflow at 1440 and 390; no console errors; form, filters, map pin and WhatsApp links exercised in Chromium; no broken media; public/ 6.7 MB.

## Round 06
Map rings fade instead of ending in a hard edge. Not re-scored.

Not checked: motion (stills only), real devices, Safari, color match numbers, frame rate.
Top gaps: media grade and sharpness (phone footage), hero composition, repeated section header layout, map design, mixed button shapes.
Stop check: bar no | floor no | stills approved no -> awaiting the owner's review.

## Round 07-11
Owner: "Keep it public".
Hero rebuilt (three-line headline, three angled video blades), footage regraded and re-cut, one-line headings on pricing and branches, one slant for all controls, dark promo bar, map and header fixes.
Critic (1, fresh) on round 10, eyeballed: 6.3/10 overall (round 05: 5.8). Bar of 9 NOT met.
Round 11 (map rings, header slivers) not re-scored.
Top gaps: soft phone footage, vertical labels over faces, annual plan below the fold, map detail.

## Round 12 (25 Dec 2026): user feedback
Changes: full NF monogram (header, band, favicon); ES/EN toggle; virtual receptionist (/api/recepcion) with answers from lib/data.js and Claude when a credential works; Google Maps embed with the old sketch as a second tab; nearest-branch WhatsApp finder; footer socials; scroll and tab animations.
Checked: build; 1440 and 390 screenshots; no sideways scroll; no console errors; 22 receptionist questions (2 wrong, fixed); language persists after reload.
Not checked: Claude replies (AI Gateway returned 403, needs a card on the team); Safari; real phones; animation smoothness; critic score not run this round.
Decisions: model claude-opus-5-6 at low effort; rate limit 12 per minute per IP, in memory; Google map per branch (the free embed shows one pin).

## Round 13 (25 Dec 2026): receptionist without any paid service
User feedback, on being asked to add a card for AI Gateway: "You don't need my credit card, and you don't need anybody's credit card."
Changes: removed the language model path and its SDK; the receptionist runs only on the site's data. Added time-of-day filters, combined class and price questions, and weekend opening lists.
Checked: build; 22 earlier questions plus 5 new ones locally. AI Gateway usage for the past 7 days shows no rows.
Decision: no outside AI service and no key.

## Round 14 (25 Dec 2026): full website
User feedback, in their words: "I want to call it Nova AI. Make it like a little bubble." "I want this landing page [...] to become a full, long website. Make sure: all the disciplines have their own page; more information; times; which branches; make sure the prices are up today as well; top tier animations gsap, three.js, lunem etc". "at the bottom, in the footer, we can have a WhatsApp funnel, like a sales funnel/booking."
Changes: pages for 12 disciplines and 7 branches, plus disciplines, branches, plans, times and booking pages; Lenis smooth scroll; three.js equipment built in code; scroll-loaded barbell; page transition; five-step WhatsApp booking; Nova AI bubble with the NF logo; mobile menu.
Prices: posts re-read today. Promo ends 26 Dec; Doble Via lists only the 6 month plan, Santos Dumont and Sur both.
Decisions: read "lunem" as Lenis; "you can have an image" answered with a live WhatsApp preview; disciplines not confirmed at a branch say "ask".
Bugs found by the browser check and fixed: booking had no time choices on weekends; old pages stayed on screen after navigation; wordmark hidden behind the language switch on phones; clipped long titles and headings.
Not checked: real phones, Safari, frame rate on a real GPU, critic score.

## Round 15 (31 Dec 2026): twenty concepts and the Mockups tab
User feedback, in their words: "I want you to give me another 20 mockups. They need to be very creative. Do not bring down the bar of quality." "gather all the mockups we've done for this specific website. I want you to upload it to our current website and have a tab called \"Mockups\" so I can see them in the near future. Upload all the mockups. I don't want to lose any of that data." "go ahead and push it to Vercel."
Changes: 20 clickable concepts in public/mockups; /mockups gallery linked from the menu and footer; every earlier round's screenshots saved in the repository (lossless WebP, same pixels).
Decisions: no separate mockups existed before, so "the mockups we've done" means the round screenshots. The expired Christmas promo is left off; regular published prices are used. Reference posts stay out of the public repo.
Checked: build; all concepts at 1440 and 390 with no page errors or sideways scroll; main interaction of 13 concepts exercised; gallery links and thumbnails load.
Not checked: real phones, Safari, frame rate, critic score.
