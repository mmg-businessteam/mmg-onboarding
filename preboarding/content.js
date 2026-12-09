/* =========================================================
   PREBOARDING PAGE CONTENT
   Everything on the welcome page that changes from term to term
   lives in this one file. You never need to edit index.html.

   The file goes in the same order as the page, top to bottom:
     1. Welcome note          6. Awards
     2. Training              7. Partner logos
     3. Org chart             8. Alumni spotlight
     4. Who to go to for what 9. Setup links
     5. Meetings             10. Learning hub button

   HOW TO EDIT (the three rules)
   - Only change the text inside the "double quotes".
   - Keep every comma, bracket [ ], and curly brace { } where it is.
   - If your text needs quotation marks inside it, use 'single
     quotes' or curly quotes (“ ”), never straight double quotes.

   To add an item to a list, copy one whole line (or one whole
   { ... }, block), paste it right below, and change the text.
   To remove one, delete its whole line or block.

   If the page shows a red "content couldn't load" bar after an
   edit, there's a typo in this file. Undo your last change, or
   check the line number the bar shows. See README.md for help.
   ========================================================= */

window.MMG_CONTENT = {

  /* ---------- 1. WELCOME NOTE ----------
     The note from the managers at the very top of the page. */
  welcome: "Hey there, new Account Executive! Welcome to MMG! We’re thrilled to have you join us. Looking forward to seeing all the great work we’ll do together come to fruition! Here's everything to know before your first training.",


  /* ---------- 2. TRAINING ----------
     The four boxes in "Your training", then the agenda list
     ("What we'll cover"), in order. */
  training: {
    when:    "Friday, December 11, 2–4 pm",
    where:   "GRC building",
    howLong: "2 hours",
    bring:   "Laptop",

    agenda: [
      "Role details & expectations",
      "Outreach and prospecting",
      "Product overview",
      "Sales tools (AdPro, Coda, Issuu, etc.)",
      "Professionalism",
      "Your action items for the first weeks",
    ],
  },


  /* ---------- 3. ORG CHART ----------
     The chart draws itself from this list, lines and all.
     - Each box is one line:
         { role: "Job title", name: "First name", reportsTo: "Their manager's job title" },
     - "name" is optional. Leave it out to show just the role.
     - "reportsTo" must match the manager's "role" exactly.
     - The top person has no "reportsTo".
     - you: true marks the green "You!" box.
     - Boxes show left to right in the same order as this list. */
  orgChart: [
    { role: "General Manager", name: "Jon" },

    { role: "Video Team", reportsTo: "General Manager" },
    { role: "Advertising Design Manager", reportsTo: "General Manager" },
    { role: "Advertising & Sales Manager", reportsTo: "General Manager" },
    { role: "Digital Analyst", reportsTo: "General Manager" },
    { role: "Social Media Manager", reportsTo: "General Manager" },

    { role: "Designer", reportsTo: "Advertising Design Manager" },
    { role: "Designer", reportsTo: "Advertising Design Manager" },

    { role: "Business Small Team Manager 1", reportsTo: "Advertising & Sales Manager" },
    { role: "Business Small Team Manager 2", reportsTo: "Advertising & Sales Manager" },

    { role: "AE", reportsTo: "Business Small Team Manager 1" },
    { role: "You!", reportsTo: "Business Small Team Manager 1", you: true },
    { role: "AE", reportsTo: "Business Small Team Manager 2" },
    { role: "AE", reportsTo: "Business Small Team Manager 2" },
  ],


  /* ---------- 4. WHO TO GO TO FOR WHAT ----------
     One card each. The page is public, so use job titles here,
     not personal names, emails, or phone numbers.
     - "icon" picks the little picture. Choose one of:
         chat, check, palette, card, calendar, chart,
         person, mail, megaphone, folder, question */
  whoToAsk: [
    { topic: "Sales questions, quota, getting unstuck", ask: "Your small team manager",     icon: "chat" },
    { topic: "Deal approvals and discounts",            ask: "Advertising & Sales Manager", icon: "check" },
    { topic: "Design requests",                         ask: "Designers",                   icon: "palette" },
    { topic: "Payments and invoices",                   ask: "General Manager",             icon: "card" },
    { topic: "Social calendar",                         ask: "Social Media Manager",        icon: "calendar" },
    { topic: "Digital analytics",                       ask: "Digital Analyst",             icon: "chart" },
  ],


  /* ---------- 5. MEETINGS ----------
     The "When:" line on each meeting card. */
  meetings: {
    bigTeamWhen:   "Check in with Advertising & Sales Manager",
    smallTeamWhen: "Check in with your small team manager",
  },


  /* ---------- 6. AWARDS ----------
     - statement: the big sentence. Words between *stars* show in
       green. Update the "four-time" count when we win again.
     - list: one line per award, shown in this order.
       For an award won more than once, list every year in "year". */
  awards: {
    statement: "We're a *four-time national College Media Company of the Year,* and our sales program has been named the best in the country four years running.",

    list: [
      { name: "1st Place College Media Company of the Year", from: "College Business & Advertising Managers", year: "2022, 2023, 2024" },
      { name: "1st Place Best College Media Sales & Marketing Program", from: "College Business & Advertising Managers", year: "2020, 2021, 2022, 2023" },
      { name: "Business Pacemaker Winner", from: "Associated Collegiate Press", year: "2024" },
    ],
  },


  /* ---------- 7. PARTNER LOGOS ----------
     The strip that scrolls sideways under "What is MMG".
     Only list businesses that are OK being shown publicly.
     - Put the logo image in shared/logos/ and write just its
       file name in "logo" (PNG or SVG with a see-through
       background looks best). Use "" to show the name as text.
     - Add showName: true to show the name beside the logo
       (handy when the logo is just an icon with no words). */
  partners: [
    { name: "Cal Poly Orfalea College of Business", logo: "orfalea-college-of-business.png" },
    { name: "SLO Transit", logo: "slo-transit-bus.png", showName: true },
    { name: "SESLOC Credit Union", logo: "sesloc.svg" },
    { name: "Joebella Coffee Roasters", logo: "joebella-coffee-roasters.png" },
    { name: "Sequel Cold Brew Tea", logo: "sequel-cold-brew-tea.png" },
    { name: "Press Quesadilla Grill", logo: "press-quesadilla-grill.png" },
  ],


  /* ---------- 8. ALUMNI SPOTLIGHT ----------
     Get each person's OK before adding them.
     - photo: a square photo of their face, saved in shared/photos/
       (remove the location data first; see README.md). Write just
       the file name, or "" for a blank circle.
     - now: where they work now, shown under their name.
     - quote: a few sentences. Long quotes show their first
       sentence big and the rest in normal text.
     - Three or four people fit best. */
  alumni: [
    {
      name: "Caitlin Willard",
      photo: "caitlin-willard.jpg",
      now: "Account Executive at Oracle",
      quote: "I can honestly say Mustang Media Group shaped the start of my career. Working in media sales gave me real experience early on, and partnering with local businesses in SLO was incredibly rewarding. There's something special about helping the shops and restaurants you love in your own community grow, and those relationships taught me how much trust and genuine care matter in sales. I also got to learn from some of the most driven leaders and teammates I've ever worked with. They challenged me, supported me, and showed me what it looks like to take ownership of your work. MMG gave me the confidence and foundation I needed to make the jump into tech sales after I graduated, and so many of the skills I rely on every day started there. I'm thankful for the experience and the people who made it what it was.",
    },
    {
      name: "Alexander Poroy",
      photo: "alexander-poroy.jpg",
      now: "Consultant at Bain & Company",
      quote: "Mustang Media Group was a fantastic part of my Cal Poly experience. It gave me the opportunity to become more connected with the SLO community and build relationships with some of the incredible local businesses that make SLO such a special place. As a Sales Team Manager, MMG also gave me my first opportunity to lead a team, which was an invaluable experience to have so early in my career. While I ultimately pursued consulting, rather than sales, the client-facing experience I gained at MMG has been incredibly valuable in my role today. Learning how to build relationships, understand a client’s business, and communicate effectively are skills that have served me well beyond my time at Cal Poly.",
    },
    {
      name: "Yuka Shindo",
      photo: "yuka-shindo.jpg",
      now: "Cortex Domain Consultant at Palo Alto Networks",
      quote: "Mustang Media Group was my introduction to the world of sales. By prospecting and pitching door-to-door to local businesses across San Luis Obispo County, I learned how to communicate product value and connect solutions directly to customer needs. That experience sparked my interest in a post-grad sales career, and the fundamentals I picked up at MMG directly translate to my work today in cybersecurity technical sales. I’m deeply grateful for the opportunities and people at MMG, and I still rely on the pitches and techniques I learned there every day.",
    },
  ],


  /* ---------- 9. SETUP LINKS ----------
     The links in the "Get set up" checklist. Use "" to hide a link.
     NEVER put logins, passwords, or Slack invite links here: the
     page is public. Managers send those directly.
     Before pasting a Drive link, make sure the folder's sharing is
     set to "Restricted" in Google Drive. */
  links: {
    adpro:   "https://mustang.eclipseservices.com/adpro/",
    drive:   "https://drive.google.com/drive/folders/1bJctU6ScXSidxSsPTF_IWzyPS3OkCQsi?usp=sharing",
    checkIn: "https://forms.gle/gYJ9QQnwTPH8WSD57",
  },


  /* ---------- 10. LEARNING HUB BUTTON ----------
     false: the button at the bottom says "Learning hub coming soon"
            and can't be clicked.
     true:  the button opens the learning hub.
     Switch to true (no quotes) once the hub is ready for new AEs. */
  learningHubReady: false,

};
