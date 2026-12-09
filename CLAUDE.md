# MMG Onboarding Project

## What this is
A senior project to improve onboarding and shorten ramp time for new Account Executives (AEs)
at Mustang Media Group (MMG), the student-run media organization at Cal Poly. AEs sell
advertising (coupon book, digital ads, social ads, special editions, KCPR radio) to local
businesses that want to reach the Cal Poly student audience.

The project has two distinct parts, built in this order:
1. **Preboarding landing page** (`/preboarding`): emailed to new AEs after they're hired,
   before their first training.
2. **Learning hub** (`/learning-hub`, name is a placeholder): an ongoing onboarding and sales
   enablement resource AEs return to whenever they're stuck.

This is NOT a CRM. MMG already uses AdPro for client records. This project develops the
salespeople, not the customer data.

## Who I am and how to work with me
- I'm an AE and manager at MMG, graduating this academic year. I'm learning to build with AI,
  so explain what you're doing in plain language as you go.
- Make small, focused changes and show me the result before moving on.
- Ask before big structural changes (new frameworks, reorganizing folders, adding dependencies).
- When something could be done several ways, briefly give me the options and recommend one.

## Folder structure
```
mmg-onboarding/
├── CLAUDE.md        ← this file
├── README.md        ← plain-English guide for whoever maintains the site (keep it current)
├── .gitignore       ← keeps research/, private/, and backups off GitHub
├── preboarding/     ← Part 1 (all changeable content is in preboarding/content.js)
├── learning-hub/    ← Part 2
├── shared/          ← logo, colors, fonts, shared CSS, and cleaned web photos only
├── research/        ← survey results, gap analysis, interview notes (PRIVATE, never uploaded)
└── private/         ← original photos, headshots, design inspo, old data files (PRIVATE)
```

## Privacy rule
The `research/` folder contains survey responses with AE names and comments. Use it for
context only. Never copy names, personal comments, or raw responses into anything we build.
Real example emails or customer stories go in only after I confirm they're approved to share.

## Current onboarding flow and gaps
Get hired → Training → Start client outreach → Big team meeting → First small team → Continue on

- **Gap 1, no preboarding:** nothing between getting hired and training.
- **Gap 2, sent out alone:** training is short and covers a lot (org chart, outreach,
  prospecting, bundling, discounts, docs and tools, professionalism, AdPro, action items),
  then AEs start outreach with no reference material.
- **Gap 3, meetings unclear:** new AEs don't know what to expect at big team or small team.
  Small team = small team manager checks on quota and struggles, and teaches sales lessons.
- **Gap 4, no growth resources:** nothing outside meetings to keep improving.

## What the research found (8 survey responses + a live group interview)
- **All 8** said "knowing what to say" was the hardest part of their first outreach.
  Face-to-face pitches had the least support (no examples at all).
- **7 of 8** felt least confident handling objections (like "no budget").
- **5 of 8** struggled with when to cross-sell or upsell; **bundling and pricing** were the
  most common "wish I'd known sooner" items and the most common held-back questions.
- **Operations confusion** was widespread: Coda, Issuu, payments and invoices after an IO is
  signed, deal approvals, design requests, social calendars, and who to ask for what.
- Only 1 of 8 said initial training was a main source of what they know; most learned
  through trial and error, managers, and other AEs. 6 of 8 go to a manager first when stuck.
- The Google Drive has useful material but is hard to navigate (especially bundles and costs).
- All 8 said they'd use a single hub, mostly **to look things up when stuck**, not to browse.

## Design principles
- **Built for lookups.** Fast to scan, easy to find an answer. Short sections, clear headings,
  search where it helps. Not long reading.
- **Mobile-friendly.** AEs will often open this on their phones.
- **Supplement people, don't replace them.** Training and meetings stay; this backs them up.
- **Content separate from code.** Prices, dates, and product details change every year. Keep
  them in simple data files (JSON or a spreadsheet export) so a non-coder can update them.
- **Link to the Drive rather than duplicate it** where the source material already exists.
- **No paid tools.** MMG has no budget for software.
- **Easy to hand off.** Someone else maintains this after I graduate, possibly with no coding
  experience.

## Tech approach
- Plain HTML, CSS, and JavaScript. No frameworks or build steps unless I agree to one.
- Shared styles and brand assets live in `/shared` so both parts match.
- Data files are `.js` files that set a variable (e.g. `window.MMG_CONTENT = {...}`) rather than
  `.json`, so pages still work when opened by double-clicking (no web server needed).
- Preboarding: everything that changes per term lives in `preboarding/content.js` (welcome,
  training, org chart, who to ask, meeting "When" lines, awards, partners, alumni, setup
  links, `learningHubReady`). HTML elements use `data-content` / `data-content-link`, and a red
  bar appears if the file has a typo. New changeable content goes there, not in HTML.
- Originals (photos, inspo) go in `private/`; only cleaned web copies go in `shared/`.
- Hosting: free GitHub Pages from the `mmg-businessteam/mmg-onboarding` repo (MMG-owned org).

## Part 1: Preboarding page (nearly done)
Goal: a warm welcome that sets expectations, so new AEs show up to training oriented.
Keep it light. It's read once or twice, not a reference library.

**Decisions made:**
- **Welcome:** a short note from the managers in the hero, with the MMG graphic. No video.
- **What is MMG** (renamed from "Who is MMG"): one-liner plus "we bring together Mustang
  News, KCPR, and MNTV" intro, the bridge diagram, a scrolling partner-logo strip (doesn't
  pause on hover), an awards statement with the list from `content.js`, and three
  "What makes us different" cards beside the team photo.
- **Training:** Friday, December 11, 2–4 pm at the GRC building, bring a laptop, six-item agenda in the managers' wording.
- **Who's who:** org chart plus "Who to go to for what" cards with icons, no hover effects.
- **Meetings:** "When" lines say to check in with the Advertising & Sales Manager (big
  team) or your small team manager (small team) instead of listing times.
- **Alumni spotlight** (renamed from "Success stories"): three approved alumni, from
  `content.js`. Changes only when clicked (no auto-advance) and stays one fixed height.
- **Setup checklist:** AdPro (login sent by manager, never posted), Drive, "Join the Slack"
  (invite sent by manager; new workspace each year), and the Quick Check-In Google Form.
- **After training:** headline "After training, here's where you'll keep growing" with a
  button to the learning hub. The button says "Learning hub coming soon" (not clickable)
  until `learningHubReady: true` in `content.js`; the hub is uploaded but unlinked meanwhile.
- **Meeting photos:** a real big team photo; the small team slot uses a filler illustration
  (`small-team-meeting.png`) until a real photo is available.
- **Footer:** logo, "Mustang Media Group · Cal Poly, San Luis Obispo", and "Back to top".
- **Look:** Instrument Sans headings and Geist body text; all main and secondary headings in
  caps and near-black; gray text darkened to `#3d3d3d` for readability.
- **Security and privacy:** no logins or invite links on the page (the Drive link is
  there, but the folder is Restricted). Photos get a
  web copy in `shared/photos/` with location data removed, and alt text names no one.

**Before launch:**
- [ ] Confirm everyone in the photos is OK being on a public page
- [ ] Delete the old versions in `preboarding/backups/` once the design is final
- [x] Put it online: live at https://mmg-businessteam.github.io/mmg-onboarding/preboarding/
      (repo `mmg-businessteam/mmg-onboarding`, Pages from `main` / root; the root
      `index.html` forwards to the preboarding page). Changes go live by committing and
      pushing with GitHub Desktop.

## Part 2: Learning hub (starting now)
**Build order:** a home page shell first (done), then the sales cycle section as the hub's spine.
- **Look:** its own calmer style from `private/design-inspo/learning-hub-inspo` (white, plain black headings, thin
  borders, MMG green buttons), sharing logo, colors, and fonts from `/shared`.
- **Home page links** live in `learning-hub/data/home.js`. Unbuilt sections go to the shared
  `coming-soon.html`; set a section's `page` once it's built.
- **Product data** for the timeline lives in a spreadsheet a non-coder can edit.
- **A "Share a win" form** collects example emails, customer stories, and small team lessons
  so the hub keeps growing after I graduate. Submissions are checked for approval before
  going on the hub.

**Sections, in priority order:**
1. **Sales cycle and how things work:** the life of a deal, stage by stage, with what you do,
   which tool (Coda, Issuu, AdPro), and who to ask. This is the spine of the hub; other
   sections link from the stage where they're needed.
2. **First two weeks path:** a milestone checklist from training to first sent outreach.
3. **Product timeline:** a visual, clickable timeline of special editions and products across
   the year. Each card uses the same template: what it is, when it runs, deadline to sell, who
   it reaches, pricing, key selling points, discovery questions, ideal clients, what it bundles
   with, a customer story. Undated products sit in an "always available" row.
   Style idea (`private/design-inspo/learning-hub-inspo/learningHubInspoProductTimeline.mov`): a sideways-sliding
   row of big rounded cards with ← → arrows, in year order; tap a card for a details table.
4. **Outreach playbook:** email, cold call, and face-to-face, each with real examples.
5. **Objection handling:** common objections with responses that have worked.
6. **Customer stories:** wins in a consistent format, organized by business type.
7. **Small team lessons archive:** each week's lesson, added after the meeting.
8. **Practice and AI help:** an outreach-drafting prompt and a discovery/objection role-play
   prompt.

## Still to be gathered (for Part 2)
- Sales cycle stages, and exactly how Coda and Issuu are used
- Product list, pricing, and special edition dates for the timeline spreadsheet
- Quota expectations for new AEs (possibly for the learning hub)
