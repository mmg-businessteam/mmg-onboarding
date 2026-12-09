# MMG New AE Welcome Site

This is the website Mustang Media Group (MMG) sends to new Account Executives (AEs)
after they're hired. It has two parts:

- **Welcome page** (`preboarding/`): what MMG is, training details, who's who, what
  meetings are like, alumni stories, and a setup checklist. New AEs read it before their
  first training.
- **Learning hub** (`learning-hub/`): a place AEs come back to when they're stuck.
  *It's still being built.* The welcome page's button to it says "Learning hub coming
  soon" until it's switched on (see [Turn on the learning hub button](#turn-on-the-learning-hub-button)).

**Live site (send this link to new AEs):**
https://mmg-businessteam.github.io/mmg-onboarding/preboarding/
(The shorter https://mmg-businessteam.github.io/mmg-onboarding/ also works. It forwards to
the same page.)

**Who owns it:** the **Advertising & Sales Manager** keeps it up to date each term.
The site lives in MMG's GitHub organization, **mmg-businessteam**, in a repository called
**mmg-onboarding** (https://github.com/mmg-businessteam/mmg-onboarding). When the owner
changes, have an organization owner add the new person to **mmg-businessteam** (on GitHub:
the organization's **People** tab → **Invite member**) before the old owner leaves.

You don't need to know how to code to keep this site up to date. Almost everything you'll
ever change is in **one file**.

---

## The one file you'll edit: `preboarding/content.js`

Everything on the welcome page that changes from term to term is in
[`preboarding/content.js`](preboarding/content.js):

| Part of the page | What's in the file |
|---|---|
| Top of the page | The welcome note from the managers |
| Your training | Date and time, location, how long, what to bring, the agenda |
| Where you fit | The org chart (job titles, and names if you want them) |
| Who to go to for what | Each topic and which role to ask |
| Meetings | The "When:" line for big team and small team |
| What is MMG | The big awards sentence and the list of awards |
| Partner logos | The businesses in the scrolling logo strip |
| Alumni spotlight | Each alum's name, photo, current job, and quote |
| Get set up | The links to AdPro, the Google Drive, and the Quick Check-In form |
| Bottom of the page | Whether the learning hub button is turned on |

You should **never need to edit `index.html`** to update the page.

### The three rules for editing `content.js`

1. **Only change the text inside the "double quotes".**
2. **Keep every comma, bracket `[ ]`, and curly brace `{ }` where it is.**
3. **Don't use straight double quotes (") inside your text.** Use 'single quotes' or
   curly quotes (“ ”) instead.

To add something to a list, copy one whole line (or one whole `{ ... },` block), paste it
right below, and change the text. To remove something, delete its whole line or block.

If you break a rule, the page shows a **red bar at the top** saying there's a typo and
roughly which line it's on. Nothing is permanently broken: fix the typo or undo your change
(see [If something breaks](#if-something-breaks)).

---

## How to make a change (on the GitHub website)

You don't need to download anything.

1. Go to https://github.com/mmg-businessteam/mmg-onboarding and sign in.
2. Click the **`preboarding`** folder, then **`content.js`**.
3. Click the **pencil icon** (✏️, "Edit this file") near the top right.
4. Make your change, following the three rules above.
5. Click the green **Commit changes…** button. In the box that pops up, write a short note
   like "Update training date for spring", then click **Commit changes** again.
6. Wait about a minute, then open the live site and **refresh the page** to check it.
   On a phone, you may need to close and reopen the tab.

---

## Common updates, step by step

All of these are in `preboarding/content.js`. Open it with the pencil icon (steps 1–3
above), make the change, then commit (step 5).

### Change the training date, time, or place

Find the section marked **2. TRAINING** and change the text in quotes:

```js
when:    "Friday, December 11, 2–4 pm",
where:   "GRC building",
howLong: "2 hours",
bring:   "Laptop",
```

To change what training covers, edit the lines under `agenda:`. They show on the page in
that order, numbered automatically.

### Change a name or role in the org chart

Find **3. ORG CHART**. Each box is one line:

```js
{ role: "General Manager", name: "Jon" },
```

- To change a name, change the text after `name:`.
- To show just a job title with no name, delete `, name: "..."` from that line.
- If you rename a role, also change it everywhere it appears after `reportsTo:`, spelled
  exactly the same. Otherwise the people under that role disappear from the chart.

### Change "Who to go to for what"

Find **4. WHO TO GO TO FOR WHAT**. Each card is one line with a topic, who to ask, and an
icon:

```js
{ topic: "Design requests", ask: "Designers", icon: "palette" },
```

The icon can be any of: `chat`, `check`, `palette`, `card`, `calendar`, `chart`,
`person`, `mail`, `megaphone`, `folder`, `question`.

The site is public, so use **job titles, not personal names, emails, or phone numbers.**

### Add, change, or remove an alumni spotlight

**Always get the person's OK first.**

1. Get a square photo of their face. Remove its location data (see
   [Adding a photo](#adding-a-photo)) and give it a simple name like `jane-doe.jpg`.
2. Upload it into the `shared/photos` folder: open that folder on GitHub, click
   **Add file → Upload files**, drop it in, and commit.
3. In `content.js`, find **8. ALUMNI SPOTLIGHT**, copy one whole person block (from `{` to
   `},`), paste it below, and fill in their details:

```js
{
  name: "Jane Doe",
  photo: "jane-doe.jpg",
  now: "Account Executive at Example Co",
  quote: "Their quote, a few sentences long.",
},
```

Three or four people fit best. To remove someone, delete their whole block.

### Add or remove a partner logo

Only add businesses that are OK being shown publicly.

1. Get the logo as a PNG or SVG, ideally with a see-through background.
2. Upload it into `shared/logos` (**Add file → Upload files**, then commit).
3. In `content.js`, find **7. PARTNER LOGOS** and add a line:

```js
{ name: "Business Name", logo: "business-logo.png" },
```

### Update the awards

Find **6. AWARDS**.

- **statement** is the big sentence. Words between `*stars*` show in green. Update the
  count ("four-time") when MMG wins again.
- **list** has one line per award. For an award won more than once, add the new year to
  `year`, e.g. `"2022, 2023, 2024, 2025"`.

### Change the Quick Check-In form, Drive, or AdPro link

Find **9. SETUP LINKS** and paste the new web address between the quotes. To hide a link,
make it empty: `""`.

- **Editing the Google Form itself** (changing its questions) doesn't need any change here.
  The link stays the same.
- **Before pasting a Drive link,** make sure the folder's sharing is set to
  **Restricted** in Google Drive, so only people you add can open it.
- **Never put logins, passwords, or Slack invite links on the site.** Anyone on the
  internet can see it. Managers send those to new AEs directly.

### Turn on the learning hub button

When the learning hub is ready for new AEs, find **10. LEARNING HUB BUTTON** and change:

```js
learningHubReady: false,
```

to

```js
learningHubReady: true,
```

(no quotes around `true`). The bottom button then becomes a working "Go to the learning
hub" link.

### Adding a photo

Photos taken on a phone often have the **GPS location where they were taken** hidden
inside them. Remove it before a photo goes on the site:

- **On a Mac:** open the photo in the **Photos** app, choose **File → Export → Export 1
  Photo**, and **uncheck "Include location information."** Set size to "Large" or
  "Medium" so the file isn't huge.
- **On an iPhone:** before sharing the photo, tap **Options** at the top of the share
  sheet and turn **Location** off.

Also make sure everyone in a photo is OK being on a public website. Photo descriptions
for screen readers (in `index.html`) should describe the scene without naming anyone.

Swapping the big team or small team meeting photo is the one change that's in
`index.html`. The easiest way: upload your new photo to `shared/photos` with **the exact
same file name** as the one it replaces (`mmg-big-team.jpg` or `small-team-meeting.png`).
GitHub replaces the old one and the page picks it up automatically.

---

## Start of each term checklist

Do this before sending the link to a new group of AEs.

- [ ] **Training:** update the date, time, place, length, and what to bring. Check the
      agenda still matches what training covers.
- [ ] **Welcome note:** reread it. Update it if the managers want to change the wording.
- [ ] **Org chart:** update names and roles for this term's team.
- [ ] **Who to go to for what:** check each topic still goes to the right role.
- [ ] **Meetings:** check the "When:" lines are still right.
- [ ] **Links:** click each link on the page (AdPro, Drive, Quick Check-In) and make sure
      it opens the right thing.
- [ ] **Drive:** confirm the folder is still set to **Restricted** and new AEs are added.
- [ ] **Slack:** it's a new workspace each year. Managers send invites directly; nothing
      changes on the site.
- [ ] **Quick Check-In form:** clear out or archive last term's responses in Google Forms
      if you want a fresh start.
- [ ] **Awards:** add any new awards and update the count in the big sentence.
- [ ] **Alumni and partners:** make sure everyone shown is still OK being on the site.
- [ ] **Photos:** make sure everyone in the photos is still OK being on a public page.
- [ ] **Check on a phone:** open the live site on your phone and scroll through the
      whole page.

---

## If something breaks

**A red bar at the top says there's a typo in `content.js`.** Open `content.js` on GitHub
and look at the line number in the message (or the line just above it). The usual causes:

- A missing comma at the end of a line
- A missing or extra quote mark (")
- A deleted bracket `]` or curly brace `}`

**The quickest fix is to undo your last change.** On GitHub, open `content.js`, click
**History** (top right of the file), open your last change, and copy the old version of
the line back. Or ask anyone comfortable with GitHub to "revert the last commit."

**A part of the page is empty, but there's no red bar.** A name probably doesn't match.
For example, in the org chart, a `reportsTo` that's spelled differently from the
manager's `role`.

**A photo doesn't show.** The file name in `content.js` has to match the uploaded file
exactly, including capital letters and the ending (`.jpg` vs `.png`).

---

## What NOT to upload

Everything on GitHub is **public**. Never upload:

- **The `research/` folder.** It holds survey responses with AE names and comments.
- **The `private/` folder.** It holds original photos (some with GPS locations), headshots,
  and design inspiration.
- **Anything with logins, passwords, or invite links.**

These folders are listed in a file called `.gitignore`, which keeps them out when using
Git or GitHub Desktop. **But dragging files onto the GitHub website ignores that list.**
Only upload the specific files you mean to, one folder at a time.

---

## What's in each folder

```
mmg-onboarding/
├── index.html        ← just forwards the short address to the welcome page
├── README.md         ← this guide
├── CLAUDE.md         ← notes for the AI assistant (Claude) used to build the site
├── preboarding/      ← the welcome page
│   ├── content.js    ← ★ the file you edit
│   ├── index.html    ← page layout (you shouldn't need to edit this)
│   ├── preboarding.css / preboarding.js ← how it looks and works
├── learning-hub/     ← the learning hub (in progress)
│   └── data/home.js  ← the hub's menu and section list
├── shared/           ← MMG logo, colors, fonts, photos, and partner logos
├── research/         ← PRIVATE, never uploaded
└── private/          ← PRIVATE, never uploaded
```

**Working on the site with AI:** `CLAUDE.md` describes the project, its rules, and the
decisions made so far. If you use Claude (or another AI assistant) to make bigger changes,
open this folder with it and it will read that file first.
