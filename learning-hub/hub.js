/* =========================================================
   Learning hub script (used on every hub page)
   - Builds the top menu from data/home.js: a dropdown per group on
     laptops, one "Menu" list on phones
   - On the home page: the "I'm stuck on..." buttons, the grouped
     "Browse the hub" list, and the placeholder search
   You shouldn't need to edit this to change content; edit
   data/home.js instead.
   ========================================================= */

// Where a section's link goes: its own page once it's built,
// otherwise the shared "Coming soon" page with the section's name.
function sectionLink(title) {
  const sections = window.HUB_SECTIONS || [];
  const match = sections.find(function (section) {
    return section.title === title;
  });
  if (match && match.page) return match.page;
  return "coming-soon.html?section=" + encodeURIComponent(title);
}

function isBuilt(title) {
  const sections = window.HUB_SECTIONS || [];
  return sections.some(function (section) {
    return section.title === title && section.page;
  });
}

// True when a link points at the page that's open right now
function isCurrentPage(href) {
  const here = location.pathname.split("/").pop() + location.search;
  return decodeURIComponent(href) === decodeURIComponent(here);
}

// ---------- Top menu ----------

function buildNav() {
  const nav = document.getElementById("hub-nav");
  const header = document.getElementById("hub-header");
  const menuButton = document.getElementById("hub-menu-button");
  if (!nav) return;

  const list = document.createElement("ul");
  list.className = "nav-list";
  const triggers = [];

  (window.HUB_GROUPS || []).forEach(function (group, index) {
    const item = document.createElement("li");
    item.className = "nav-item";

    // The word in the bar ("Selling ▾") that opens the dropdown
    const trigger = document.createElement("button");
    trigger.type = "button";
    trigger.className = "nav-trigger";
    trigger.id = "nav-trigger-" + index;
    trigger.setAttribute("aria-expanded", "false");
    trigger.setAttribute("aria-controls", "nav-panel-" + index);
    trigger.textContent = group.name;
    triggers.push(trigger);

    // The dropdown itself. On phones the group name shows as a label instead.
    const panel = document.createElement("div");
    panel.className = "nav-panel";
    panel.id = "nav-panel-" + index;

    const label = document.createElement("p");
    label.className = "nav-panel-label";
    label.textContent = group.name;
    panel.appendChild(label);

    const links = document.createElement("ul");
    links.className = "nav-links";
    group.sections.forEach(function (title) {
      const li = document.createElement("li");
      const link = document.createElement("a");
      link.href = sectionLink(title);
      link.textContent = title;
      if (isCurrentPage(link.getAttribute("href"))) {
        link.setAttribute("aria-current", "page");
      }
      li.appendChild(link);
      links.appendChild(li);
    });
    panel.appendChild(links);

    trigger.addEventListener("click", function () {
      const opening = trigger.getAttribute("aria-expanded") !== "true";
      closeDropdowns();
      if (opening) {
        trigger.setAttribute("aria-expanded", "true");
        item.classList.add("is-open");
      }
    });

    item.append(trigger, panel);
    list.appendChild(item);
  });

  nav.appendChild(list);

  // On phones the welcome-page link moves into the menu
  const welcome = document.createElement("a");
  welcome.className = "nav-welcome";
  welcome.href = "../preboarding/index.html";
  welcome.textContent = "New here? Start with the welcome page";
  nav.appendChild(welcome);

  function closeDropdowns() {
    triggers.forEach(function (trigger) {
      trigger.setAttribute("aria-expanded", "false");
      trigger.parentElement.classList.remove("is-open");
    });
  }

  // Close a dropdown when clicking anywhere else
  document.addEventListener("click", function (event) {
    if (!nav.contains(event.target)) closeDropdowns();
  });

  // Escape closes whatever is open and puts focus back where it was
  document.addEventListener("keydown", function (event) {
    if (event.key !== "Escape") return;
    const open = triggers.find(function (trigger) {
      return trigger.getAttribute("aria-expanded") === "true";
    });
    if (open) {
      closeDropdowns();
      open.focus();
    } else if (header.classList.contains("menu-open")) {
      setMenu(false);
      menuButton.focus();
    }
  });

  // Phone "Menu" button: shows or hides the whole list
  function setMenu(open) {
    header.classList.toggle("menu-open", open);
    menuButton.setAttribute("aria-expanded", open ? "true" : "false");
    menuButton.textContent = open ? "Close" : "Menu";
  }

  if (menuButton) {
    menuButton.addEventListener("click", function () {
      setMenu(!header.classList.contains("menu-open"));
    });
  }
}

// ---------- Home page only ----------

// The pill buttons under the search box
function showStuckLinks() {
  const list = document.getElementById("stuck-list");
  if (!list) return;
  (window.HUB_STUCK || []).forEach(function (item) {
    const li = document.createElement("li");
    const link = document.createElement("a");
    link.className = "stuck-chip";
    link.href = sectionLink(item.goesTo);
    link.textContent = item.label;
    li.appendChild(link);
    list.appendChild(li);
  });
}

// Every section, grouped the same way as the top menu,
// with a "Coming soon" tag on the ones not built yet
function showBrowseGroups() {
  const box = document.getElementById("browse-groups");
  if (!box) return;
  (window.HUB_GROUPS || []).forEach(function (group) {
    const column = document.createElement("div");
    column.className = "browse-group";

    const heading = document.createElement("h3");
    heading.textContent = group.name;
    column.appendChild(heading);

    const list = document.createElement("ul");
    list.className = "browse-list";
    group.sections.forEach(function (title) {
      const li = document.createElement("li");
      const link = document.createElement("a");
      link.className = "browse-row";
      link.href = sectionLink(title);

      const name = document.createElement("span");
      name.className = "browse-title";
      name.textContent = title;
      link.appendChild(name);

      if (!isBuilt(title)) {
        const tag = document.createElement("span");
        tag.className = "soon-badge";
        tag.textContent = "Coming soon";
        link.appendChild(tag);
      }

      const arrow = document.createElement("span");
      arrow.className = "browse-arrow";
      arrow.setAttribute("aria-hidden", "true");
      arrow.textContent = "→";
      link.appendChild(arrow);

      li.appendChild(link);
      list.appendChild(li);
    });
    column.appendChild(list);
    box.appendChild(column);
  });
}

// Placeholder search: stops the page from reloading and nudges
// people toward the shortcut buttons.
function setUpSearch() {
  const form = document.getElementById("search-form");
  const note = document.getElementById("search-note");
  if (!form) return;
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    note.classList.add("is-flashing");
    setTimeout(function () {
      note.classList.remove("is-flashing");
    }, 1200);
  });
}

buildNav();
showStuckLinks();
showBrowseGroups();
setUpSearch();
