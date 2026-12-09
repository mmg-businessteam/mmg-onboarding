/* =========================================================
   LEARNING HUB LINKS
   Controls the top menu (on every hub page), the "Browse the hub"
   list on the home page, and the "I'm stuck on..." buttons.

   HOW TO EDIT
   - SECTIONS: one block per section of the hub.
       title: the name shown in the menu and lists.
       page:  the file that section lives in, e.g. "outreach.html".
              Leave it as "" while the section isn't built yet; the
              link then goes to a "Coming soon" page.
   - GROUPS: the three menu headings, and which sections sit under
     each one, in order. Titles must match SECTIONS exactly.
   - STUCK: one block per "I'm stuck on..." button.
       label:  the button text.
       goesTo: the title of the section that answers it (must match
               a title in SECTIONS exactly).
     So when a section is built, you only set its "page" once and the
     menu, the list, and every button pointing to it update too.
   - Only change the text inside the "quotes".
   - Keep the commas at the ends of lines and after each } block.
   ========================================================= */

window.HUB_SECTIONS = [
  { title: "Sales cycle",          page: "" },
  { title: "First two weeks",      page: "" },
  { title: "Who to ask",           page: "" },
  { title: "Product timeline",     page: "" },
  { title: "Outreach playbook",    page: "" },
  { title: "Objection handling",   page: "" },
  { title: "How to prospect",      page: "" },
  { title: "Small team lessons",   page: "" },
  { title: "Practice and AI help", page: "" },
];

window.HUB_GROUPS = [
  {
    name: "Get started",
    sections: ["Sales cycle", "First two weeks", "Who to ask"],
  },
  {
    name: "Selling",
    sections: ["Product timeline", "Outreach playbook", "Objection handling"],
  },
  {
    name: "Keep growing",
    sections: ["How to prospect", "Small team lessons", "Practice and AI help"],
  },
];

window.HUB_STUCK = [
  { label: "Writing my first email",   goesTo: "Outreach playbook" },
  { label: "Pricing a bundle",         goesTo: "Product timeline" },
  { label: "Handling “no budget”",     goesTo: "Objection handling" },
  { label: "What happens after an IO is signed", goesTo: "Sales cycle" },
  { label: "Who to ask",               goesTo: "Who to ask" },
];
