---
version: 1
slug: "src-pages-studio-tsx"
primary_target: "src/pages/Studio.tsx"
related_targets: ["src/components/studio/Showcase.tsx","src/components/studio/StudioHero.tsx"]
---

# Studio: web work for freelance clients

Scope: the /studio route at src/pages/Studio.tsx and src/components/studio/. Visitor mode: Persuade. The visitor is a small-business owner sent a direct link; they should believe he builds sites that work (bookings, stores, 3D) and email him. The main page (/) stays AI/ML-first and links here only from Contact and the footer.

Proof: three concept sites for fictional businesses (github.com/Janesh-e/demo-websites), screens captured from the live GitHub Pages builds into public/work/studio/. Always labelled as concept builds; no client names, prices, testimonials or counts.

Gaming Fever also shows its AI concierge (Fever Desk) and owner portal (/admin/). Those screens were captured from the local dev build on 2026-11-30 with no OpenRouter key: the concierge conversation and the inbox draft were written for the capture, run through the real UI, and the frame note says so (screen `note` in content.ts). Recapture with real model output once the key is live on Cloudflare.

## Direction contract

THESIS: The sites are the pitch. Visitors see three working sites, then see each feature pinned to the place on the screen where it lives. Rejects the freelancer template of service cards, pricing tiers and testimonials.

OWN-WORLD: The Attention Field, unchanged. Carbon ground, bone ink, hairlines. Amber marks the selected feature and its spot on the screen. Wires go from teal to amber. One typeface, Mona Sans, with width as the focus signal.

STORY: In one screen: he builds sites that do something, and here are three. Then: try them, what he can build, why AI is his edge (Rheticus, HustlrMate), how a project runs, and an email with the subject filled in.

FIRST VIEWPORT: The headline "Websites that do something." sits at the left at about 5.5rem. The role line and two buttons sit right ("See the sites" primary, "Start a project"). Below them, three browser frames in a row. Hovering one scrolls its whole home page.

FORM: Extension of the established Attention Field world. The structure came from a plan the user approved, so no concept roll ran. seed: none (unavailable)

SIGNATURE: Selecting a feature (by hover, click or arrow keys, or the idle walk) draws a teal-to-amber attention line from its row to an amber ring on the live screen.

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Open

- Prices are not shown. The page says projects are quoted after a conversation. Ask the user before adding numbers.
- The service list is inferred from the demos plus HustlrMate's Razorpay work. The user should confirm it.
- 2026-11-30: added the "Clients so far" dot map (ClientMap.tsx) after the sites. Client cities and counts come from the user (`clientPlaces` in content.ts); Ajman has 1 client (confirmed by the user). Heat is a gaussian sum over nearby cities (180 km spread), coloured on the green-to-orange half of the heat ramp. Land grid is generated from Natural Earth (src/data/worldDots.ts).
