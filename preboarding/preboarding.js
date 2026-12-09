/* =========================================================
   Preboarding page script
   - Fills in all the changeable text, lists, and links from content.js
   - Remembers checked setup tasks and shows a progress bar
   - Scroll effects: fade-in, agenda timeline, highlighted menu
     link, and a shadow under the top bar
   You shouldn't need to edit this to change content; edit
   content.js instead.
   ========================================================= */

// Shows text on the page. Text starting with "[PLACEHOLDER" gets the
// yellow highlight so it's easy to spot.
function makeText(text) {
  text = text == null ? "" : String(text);
  const span = document.createElement("span");
  span.textContent = text;
  if (text.startsWith("[PLACEHOLDER")) {
    span.className = "placeholder";
  }
  return span;
}

// The page's content from content.js (an empty one if it didn't load)
const CONTENT = window.MMG_CONTENT || {};

// Looks up a value like "training.when" in the content file
function getContent(path) {
  return path.split(".").reduce(function (value, key) {
    return value == null ? undefined : value[key];
  }, CONTENT);
}

// If content.js is missing or has a typo, show a plain-English
// message at the top of the page instead of a half-empty page
function showContentError() {
  if (window.MMG_CONTENT) return;
  const error = window.MMG_CONTENT_ERROR;
  const bar = document.createElement("div");
  bar.className = "content-error";
  bar.setAttribute("role", "alert");
  bar.textContent =
    "Some of this page's content couldn't load. There's probably a typo in preboarding/content.js" +
    (error && error.line ? " near line " + error.line : "") +
    " (often a missing comma, quote mark, or bracket). Undo the last change to that file, or see README.md for help.";
  document.body.prepend(bar);
}

// Fills every element marked data-content="..." with that text, and
// every link marked data-content-link="..." with that web address.
// A link with no address in content.js is hidden.
function fillContent() {
  document.querySelectorAll("[data-content]").forEach(function (element) {
    const value = getContent(element.getAttribute("data-content"));
    if (typeof value === "string") element.textContent = value;
  });
  document.querySelectorAll("[data-content-link]").forEach(function (link) {
    const address = getContent(link.getAttribute("data-content-link"));
    if (address) link.href = address;
    else link.hidden = true;
  });
}

// The training agenda: one numbered step per item
function showAgenda() {
  const list = document.getElementById("training-agenda");
  const agenda = getContent("training.agenda") || [];
  if (!list) return;
  agenda.forEach(function (item, index) {
    const step = document.createElement("li");
    step.className = "timeline-step";
    step.setAttribute("data-reveal", "");
    step.innerHTML = '<span class="step-dot"></span><span class="step-title"></span>';
    step.querySelector(".step-dot").textContent = index + 1;
    step.querySelector(".step-title").appendChild(makeText(item));
    list.appendChild(step);
  });
}

// The little pictures for the "Who to go to for what" cards.
// The names here are the ones you can use for "icon" in content.js.
const ICONS = {
  chat: '<path d="M21 12a8 8 0 0 1-11.6 7.1L4 20.5l1.4-4.6A8 8 0 1 1 21 12z"/>',
  check: '<circle cx="12" cy="12" r="9"/><path d="m8.5 12.2 2.4 2.4 4.6-4.9"/>',
  palette: '<path d="M12 3a9 9 0 1 0 0 18c1.1 0 1.8-.9 1.8-1.9 0-.5-.2-.9-.5-1.3-.3-.3-.5-.8-.5-1.3 0-1 .8-1.8 1.8-1.8H17a4 4 0 0 0 4-4C21 6.5 17 3 12 3z"/><circle cx="7.5" cy="11" r="1"/><circle cx="10" cy="7" r="1"/><circle cx="15" cy="7.5" r="1"/>',
  card: '<rect x="2.5" y="5" width="19" height="14" rx="2.5"/><path d="M2.5 10h19M6.5 15h3"/>',
  calendar: '<rect x="3.5" y="5" width="17" height="15.5" rx="2.5"/><path d="M3.5 10h17M8 3v4M16 3v4"/>',
  chart: '<path d="M4 20h16M7 16v-4M12 16V7M17 16v-6"/>',
  person: '<circle cx="12" cy="8" r="3.5"/><path d="M5 20a7 7 0 0 1 14 0"/>',
  mail: '<rect x="3" y="5.5" width="18" height="13" rx="2.5"/><path d="m3.5 7 8.5 6 8.5-6"/>',
  megaphone: '<path d="M4 10v4a1 1 0 0 0 1 1h2l6 4V5L7 9H5a1 1 0 0 0-1 1z"/><path d="M17 9a4 4 0 0 1 0 6"/>',
  folder: '<path d="M3.5 7.5A2 2 0 0 1 5.5 5.5h4l2 2.5h7a2 2 0 0 1 2 2v7.5a2 2 0 0 1-2 2h-13a2 2 0 0 1-2-2z"/>',
  question: '<circle cx="12" cy="12" r="9"/><path d="M9.6 9.5a2.5 2.5 0 1 1 3.4 2.3c-.6.3-1 .8-1 1.5v.4"/><circle cx="12" cy="16.8" r=".6"/>',
};

// The "Who to go to for what" cards
function showWhoToAsk() {
  const grid = document.getElementById("ask-grid");
  const cards = getContent("whoToAsk") || [];
  if (!grid) return;
  cards.forEach(function (card) {
    const tile = document.createElement("li");
    tile.className = "ask-tile";
    tile.innerHTML =
      '<span class="ask-icon" aria-hidden="true"><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" stroke-linejoin="round">' +
      (ICONS[card.icon] || ICONS.question) +
      '</svg></span><span class="ask-topic"></span><span class="ask-who"></span>';
    tile.querySelector(".ask-topic").appendChild(makeText(card.topic || ""));
    tile.querySelector(".ask-who").appendChild(makeText("Ask: " + (card.ask || "")));
    grid.appendChild(tile);
  });
}

// The big awards sentence. Words between *stars* are shown in green.
function showAwardsStatement() {
  const statement = document.getElementById("awards-statement");
  const text = getContent("awards.statement");
  if (!statement) return;
  if (!text) {
    statement.hidden = true;
    return;
  }
  text.split("*").forEach(function (part, index) {
    if (!part) return;
    const piece = makeText(part);
    if (index % 2 === 1) piece.className = "awards-highlight";
    statement.appendChild(piece);
  });
}

// The button at the bottom: a real link once learningHubReady is true
function showHubButton() {
  const button = document.getElementById("hub-button");
  if (!button || CONTENT.learningHubReady !== true) return;
  const link = document.createElement("a");
  link.className = "button button--dark";
  link.id = "hub-button";
  link.href = "../learning-hub/index.html";
  link.textContent = "Go to the learning hub";
  button.replaceWith(link);
}

// Builds one entry per award (year, name, then who gave it)
function showAwards() {
  const list = document.getElementById("awards-list");
  const awards = getContent("awards.list") || [];

  awards.forEach(function (award) {
    const row = document.createElement("li");
    row.className = "award";
    row.innerHTML = '<span class="award-year"></span><span class="award-name"></span>';

    row.querySelector(".award-year").appendChild(makeText(award.year));
    row.querySelector(".award-name").appendChild(makeText(award.name));

    if (award.from) {
      const from = makeText(award.from);
      from.classList.add("award-from");
      row.appendChild(from);
    }

    list.appendChild(row);
  });
}

// Builds the scrolling partner strip from content.js. Customers
// with a logo show the image (from shared/logos/); the rest show their name.
// The list is added twice so the scrolling loop looks seamless; the copy
// is hidden from screen readers so names aren't read out twice.
function showCustomers() {
  const track = document.getElementById("customer-track");
  const customers = getContent("partners") || [];
  if (!track || customers.length === 0) {
    document.querySelector(".about-partners").hidden = true;
    return;
  }

  [false, true].forEach(function (isCopy) {
    const list = document.createElement("ul");
    list.className = "marquee-list";
    if (isCopy) list.setAttribute("aria-hidden", "true");

    customers.forEach(function (customer) {
      const item = document.createElement("li");
      item.className = "customer";

      if (customer.logo) {
        const img = document.createElement("img");
        img.src = "../shared/logos/" + customer.logo;
        img.alt = customer.showName ? "" : customer.name;
        item.appendChild(img);

        // Icon-only logos can show the name beside them
        if (customer.showName) {
          const name = makeText(customer.name);
          name.classList.add("customer-name");
          item.appendChild(name);
        }
      } else {
        const name = makeText(customer.name);
        name.classList.add("customer-name");
        item.appendChild(name);
      }

      list.appendChild(item);
    });

    track.appendChild(list);
  });
}

// Draws the org chart from content.js. Each person is placed under
// the role in their "reportsTo", and the boxes above "You!" get a green
// outline so new AEs can trace their path to the top.
function showOrgChart() {
  const tree = document.getElementById("org-tree");
  const people = getContent("orgChart") || [];
  if (!tree || people.length === 0) return;

  // Roles on the path from "You!" up to the top
  const path = new Set();
  let current = people.find(function (person) { return person.you; });
  while (current) {
    path.add(current.role);
    const boss = current.reportsTo;
    current = people.find(function (person) { return person.role === boss; });
  }

  function addPeople(parentList, manager, depth) {
    const team = people.filter(function (person) { return person.reportsTo === manager; });
    if (team.length === 0) return;

    const list = document.createElement("ul");
    team.forEach(function (person) {
      const item = document.createElement("li");
      const box = document.createElement("div");
      box.className = "org-node";
      if (!manager) box.classList.add("org-node--top");
      if (person.you) box.classList.add("org-node--you");
      else if (manager && path.has(person.role)) box.classList.add("org-node--path");

      const role = makeText(person.role);
      role.classList.add("org-role");
      box.appendChild(role);

      if (person.name) {
        const name = makeText(person.name);
        name.classList.add("org-name");
        box.appendChild(name);
      }

      item.appendChild(box);
      // The depth limit stops a typo (someone reporting to themselves)
      // from freezing the page
      if (depth < 8) addPeople(item, person.role, depth + 1);
      list.appendChild(item);
    });
    parentList.appendChild(list);
  }

  addPeople(tree, undefined, 0);
}

// Builds the alumni spotlight from content.js: one row per person on the
// left, and the picked person's quote in the big panel. The panel only
// changes when someone clicks a row or uses the arrow keys.
function showStories() {
  const tabs = document.getElementById("story-tabs");
  const panel = document.getElementById("story-panel");
  const stories = getContent("alumni") || [];
  if (!tabs || stories.length === 0) {
    document.getElementById("stories").hidden = true;
    return;
  }

  const buttons = stories.map(function (story, index) {
    const item = document.createElement("li");
    item.setAttribute("role", "presentation");

    const button = document.createElement("button");
    button.type = "button";
    button.className = "story-tab";
    button.id = "story-tab-" + index;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-controls", "story-panel");

    if (story.photo) {
      const img = document.createElement("img");
      img.className = "story-photo";
      img.src = "../shared/photos/" + story.photo;
      img.alt = "";
      button.appendChild(img);
    } else {
      const slot = document.createElement("span");
      slot.className = "story-photo story-photo--empty";
      slot.setAttribute("aria-hidden", "true");
      button.appendChild(slot);
    }

    const text = document.createElement("span");
    text.className = "story-text";
    [["story-name", story.name], ["story-now", story.now]].forEach(function (part) {
      if (!part[1]) return;
      const line = makeText(part[1]);
      line.classList.add(part[0]);
      text.appendChild(line);
    });
    button.appendChild(text);

    button.addEventListener("click", function () {
      select(index);
    });

    // Up/down arrow keys move between people
    button.addEventListener("keydown", function (event) {
      const step = { ArrowDown: 1, ArrowRight: 1, ArrowUp: -1, ArrowLeft: -1 }[event.key];
      if (!step) return;
      event.preventDefault();
      const next = (index + step + stories.length) % stories.length;
      select(next);
      buttons[next].focus();
    });

    item.appendChild(button);
    tabs.appendChild(item);
    return button;
  });

  // Puts one person's quote and name into the panel
  function fill(index) {
    const story = stories[index];
    panel.innerHTML = '<blockquote class="story-quote"></blockquote><p class="story-credit"></p>';
    const quote = panel.querySelector(".story-quote");

    // Long quotes: the first sentence is shown big, the rest as normal text
    const quoteText = story.quote || "";
    const firstSentence = quoteText.match(/^.+?[.!?](\s|$)/);
    if (quoteText.length > 220 && firstSentence) {
      const lead = makeText(firstSentence[0].trim());
      lead.classList.add("story-quote-lead");
      const rest = makeText(quoteText.slice(firstSentence[0].length));
      rest.classList.add("story-quote-rest");
      quote.append(lead, rest);
    } else {
      quote.appendChild(makeText(quoteText));
    }
    panel.querySelector(".story-credit").appendChild(makeText(story.name));
  }

  let current = 0;

  function select(index) {
    current = index;
    buttons.forEach(function (button, i) {
      const isOpen = i === index;
      button.classList.toggle("is-active", isOpen);
      button.setAttribute("aria-selected", isOpen);
      button.tabIndex = isOpen ? 0 : -1;
    });

    panel.setAttribute("aria-labelledby", buttons[index].id);
    fill(index);

    // Restart the fade-in
    panel.classList.remove("is-changing");
    void panel.offsetWidth;
    panel.classList.add("is-changing");
  }

  // Keeps the panel (and the dark section around it) the same height for
  // everyone: quickly tries each quote, then locks the panel to the tallest.
  // Runs again when the window is resized or the fonts finish loading,
  // since both change how tall the text is.
  function fitPanel() {
    panel.style.minHeight = "";
    let tallest = 0;
    stories.forEach(function (story, i) {
      fill(i);
      tallest = Math.max(tallest, panel.offsetHeight);
    });
    fill(current);
    panel.style.minHeight = tallest + "px";
  }

  select(0);
  fitPanel();

  // Measure again when the section's width changes (phone turned sideways,
  // window resized) or when the fonts finish loading
  let lastWidth = panel.offsetWidth;
  let resizeWait;
  function refitIfWidthChanged() {
    if (panel.offsetWidth === lastWidth) return;
    lastWidth = panel.offsetWidth;
    clearTimeout(resizeWait);
    resizeWait = setTimeout(fitPanel, 150);
  }
  if ("ResizeObserver" in window) {
    new ResizeObserver(refitIfWidthChanged).observe(panel);
  } else {
    window.addEventListener("resize", refitIfWidthChanged);
  }
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(fitPanel);
}

// Remembers checked setup tasks on this device, so they stay checked after
// a reload, and keeps the progress bar up to date. Each task is saved by its
// text, so editing a task's wording just unchecks that one task. If the
// browser blocks saving (e.g. private browsing), the checkboxes still work;
// they just won't be remembered.
function rememberChecklist() {
  const saveKey = "mmg-preboarding-setup";
  const boxes = document.querySelectorAll(".checklist input[type=checkbox]");
  let saved = {};
  try {
    saved = JSON.parse(localStorage.getItem(saveKey)) || {};
  } catch (error) {
    // Nothing saved yet, or saving isn't allowed. Start fresh.
  }

  boxes.forEach(function (box) {
    const task = box.closest("label").textContent.replace(/\s+/g, " ").trim();
    box.checked = saved[task] === true;

    box.addEventListener("change", function () {
      saved[task] = box.checked;
      try {
        localStorage.setItem(saveKey, JSON.stringify(saved));
      } catch (error) {
        // Saving isn't allowed in this browser. Nothing else to do.
      }
      updateProgress(boxes);
    });
  });

  updateProgress(boxes);
}

// Updates "2 of 4 done", the bar, and the "all set" message
function updateProgress(boxes) {
  const total = boxes.length;
  const done = Array.from(boxes).filter(function (box) { return box.checked; }).length;
  const progress = document.querySelector(".progress");

  progress.querySelector("[data-progress-count]").textContent = done;
  progress.querySelector("[data-progress-total]").textContent = total;
  progress.querySelector(".progress-bar").setAttribute("aria-valuenow", Math.round((done / total) * 100));
  progress.querySelector(".progress-fill").style.setProperty("--done", done / total);
  progress.classList.toggle("is-complete", done === total);
}

// Fades things in as they scroll into view. Items inside a
// [data-reveal-stagger] group appear one after another.
function revealOnScroll() {
  document.querySelectorAll("[data-reveal-stagger]").forEach(function (group) {
    Array.from(group.children).forEach(function (child, index) {
      child.setAttribute("data-reveal", "");
      child.style.setProperty("--reveal-delay", index * 90 + "ms");
    });
  });

  const items = document.querySelectorAll("[data-reveal]");

  // Very old browsers: just show everything
  if (!("IntersectionObserver" in window)) {
    items.forEach(function (item) { item.classList.add("is-visible"); });
    return;
  }

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { rootMargin: "0px 0px -10% 0px" });

  items.forEach(function (item) { observer.observe(item); });
}

// Agenda timeline: the green line grows and steps light up as the
// middle of the screen passes them
function updateTimeline() {
  const timeline = document.querySelector(".timeline");
  if (!timeline) return;

  const middle = window.innerHeight * 0.55;
  const box = timeline.getBoundingClientRect();
  const progress = Math.min(Math.max((middle - box.top) / box.height, 0), 1);
  timeline.style.setProperty("--progress", progress);

  timeline.querySelectorAll(".timeline-step").forEach(function (step) {
    const stepBox = step.getBoundingClientRect();
    step.classList.toggle("is-active", stepBox.top + stepBox.height / 2 < middle);
  });
}

// Highlights the menu link for the section you're reading
function highlightCurrentSection() {
  const links = document.querySelectorAll(".page-nav a");
  if (!("IntersectionObserver" in window)) return;

  const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (!entry.isIntersecting) return;
      const id = entry.target.id;

      links.forEach(function (link) {
        const isCurrent = link.getAttribute("href") === "#" + id;
        link.classList.toggle("is-active", isCurrent);
        if (isCurrent) {
          link.setAttribute("aria-current", "true");
          // On phones, slide the link row so the current link is visible
          const row = link.closest("ul");
          row.scrollTo({ left: link.offsetLeft - 16, behavior: "smooth" });
        } else {
          link.removeAttribute("aria-current");
        }
      });
    });
  }, { rootMargin: "-45% 0px -50% 0px" });

  document.querySelectorAll("main > section[id]").forEach(function (section) {
    observer.observe(section);
  });
}

// Top bar: gets a shadow once you've scrolled a little
function setUpHeader() {
  const header = document.querySelector(".site-header");

  return function () {
    header.classList.toggle("is-scrolled", window.scrollY > 10);
  };
}

// Runs the scroll effects at most once per screen refresh
function onScroll() {
  const updateHeader = setUpHeader();
  let waiting = false;

  function update() {
    updateHeader();
    updateTimeline();
    waiting = false;
  }

  window.addEventListener("scroll", function () {
    if (!waiting) {
      waiting = true;
      window.requestAnimationFrame(update);
    }
  }, { passive: true });

  window.addEventListener("resize", updateTimeline);
  update();
}

// Runs each part on its own, so a mistake in one part of content.js
// (say, a misspelled name in the org chart) doesn't stop the rest of
// the page from loading
function run(part) {
  try {
    part();
  } catch (error) {
    console.error("Problem in " + part.name + ":", error);
  }
}

[
  showContentError,
  fillContent,
  showAgenda,
  showWhoToAsk,
  showAwardsStatement,
  showHubButton,
  showAwards,
  showCustomers,
  showOrgChart,
  showStories,
  rememberChecklist,
  revealOnScroll,
  highlightCurrentSection,
  onScroll,
].forEach(run);
