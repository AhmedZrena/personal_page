/* =========================================================
   DATA — Add new projects or sandbox items right here!
   No HTML editing required.
   ========================================================= */

const PROJECTS = [
  {
    title: "Home Lab Monitoring Stack",
    category: "Technical",
    status: "2026",
    description:
      "Self-hosted Prometheus and Grafana setup tracking server health, power draw, and local network latency with automated alerts.",
    tags: ["Docker", "Linux", "Prometheus", "Grafana"],
    links: [
      { label: "GitHub ↗", url: "https://github.com/yourusername/homelab-monitor" },
      { label: "Write-up ↗", url: "#" }
    ]
  },
  {
    title: "CLI Expense & Habit Tracker",
    category: "Technical",
    status: "Active",
    description:
      "A lightweight terminal tool written in Python that logs daily habits and expenses to a local SQLite database with simple ASCII charts.",
    tags: ["Python", "SQLite", "CLI"],
    links: [
      { label: "GitHub ↗", url: "https://github.com/yourusername/cli-tracker" }
    ]
  },
  {
    title: "ESP32 Desk Weather Display",
    category: "Experiments",
    status: "Prototype",
    description:
      "An e-ink desktop widget powered by an ESP32 that pulls local weather and indoor air quality data over MQTT every 15 minutes.",
    tags: ["ESP32", "C++", "MQTT", "Hardware"],
    links: [
      { label: "Build Log ↗", url: "#" }
    ]
  },
  {
    title: "Weekend Film Photography Roll",
    category: "Hobbies",
    status: "Ongoing",
    description:
      "Placeholder for a non-tech project—add photography galleries, woodworking logs, recipes, or any creative build right here.",
    tags: ["35mm", "Photography", "Creative"],
    links: [
      { label: "View Gallery ↗", url: "#" }
    ]
  }
];

const SANDBOX_ITEMS = [
  {
    label: "Currently Exploring",
    title: "Learning Rust by rebuilding CLI tools",
    description:
      "Slowly working through the Rust book and rewriting a few small Python scripts to get comfortable with ownership and memory safety.",
    linkText: "Notes coming soon",
    url: "#"
  },
  {
    label: "Hobby Slot",
    title: "Photography & Field Notes",
    description:
      "A spot reserved for camera gear experiments, favorite shots, or short essays on things outside of software engineering.",
    linkText: "Swap this card →",
    url: "#"
  },
  {
    label: "Idea Backlog",
    title: "Mechanical Keyboard Build",
    description:
      "Planning a custom split keyboard build with tactile switches and a simple 3D-printed case.",
    linkText: "Track progress →",
    url: "#"
  }
];

/* =========================================================
   THEME TOGGLE (Default: Dark Mode, persisted in localStorage)
   ========================================================= */
const root = document.documentElement;
const themeToggle = document.getElementById("theme-toggle");

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  localStorage.setItem("theme", theme);
}

const savedTheme = localStorage.getItem("theme");
applyTheme(savedTheme || "dark");

themeToggle.addEventListener("click", () => {
  const current = root.getAttribute("data-theme");
  applyTheme(current === "dark" ? "light" : "dark");
});

/* =========================================================
   MOBILE NAVIGATION MENU
   ========================================================= */
const menuToggle = document.getElementById("mobile-menu-toggle");
const siteNav = document.getElementById("site-nav");

menuToggle.addEventListener("click", () => {
  const isOpen = siteNav.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});

// Close mobile menu when a link is clicked
siteNav.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    siteNav.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

/* =========================================================
   RENDER PROJECTS & CATEGORY FILTERS
   ========================================================= */
const filtersContainer = document.getElementById("project-filters");
const projectsGrid = document.getElementById("projects-grid");

// Automatically build unique category list from PROJECTS
const categories = ["All", ...new Set(PROJECTS.map((p) => p.category))];
let activeCategory = "All";

function renderFilters() {
  filtersContainer.innerHTML = "";
  categories.forEach((category) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = `filter-btn${category === activeCategory ? " active" : ""}`;
    btn.textContent = category;
    btn.setAttribute("aria-pressed", String(category === activeCategory));
    btn.addEventListener("click", () => {
      activeCategory = category;
      renderFilters();
      renderProjects();
    });
    filtersContainer.appendChild(btn);
  });
}

function renderProjects() {
  const filtered =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((p) => p.category === activeCategory);

  projectsGrid.innerHTML = filtered
    .map(
      (project) => `
      <article class="project-card">
        <div class="card-meta">
          <span class="card-category">${project.category}</span>
          <span class="card-status">${project.status || ""}</span>
        </div>
        <h3 class="card-title">${project.title}</h3>
        <p class="card-desc">${project.description}</p>
        <ul class="card-tags">
          ${project.tags.map((tag) => `<li class="tag">${tag}</li>`).join("")}
        </ul>
        <div class="card-links">
          ${project.links
            .map(
              (link) =>
                `<a href="${link.url}" class="card-link" target="_blank" rel="noopener noreferrer">${link.label}</a>`
            )
            .join("")}
        </div>
      </article>
    `
    )
    .join("");
}

/* =========================================================
   RENDER SANDBOX / BEYOND TECH
   ========================================================= */
const sandboxGrid = document.getElementById("sandbox-grid");

function renderSandbox() {
  sandboxGrid.innerHTML = SANDBOX_ITEMS.map(
    (item) => `
    <article class="sandbox-card">
      <span class="sandbox-label">${item.label}</span>
      <h3 class="sandbox-title">${item.title}</h3>
      <p class="sandbox-desc">${item.description}</p>
      ${
        item.url && item.linkText
          ? `<a href="${item.url}" class="sandbox-link">${item.linkText}</a>`
          : ""
      }
    </article>
  `
  ).join("");
}

/* =========================================================
   INIT
   ========================================================= */
renderFilters();
renderProjects();
renderSandbox();
document.getElementById("year").textContent = new Date().getFullYear();