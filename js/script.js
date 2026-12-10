"use strict";

const byId = (id) => document.getElementById(id);
const safeText = (value) => String(value ?? "");

function makeElement(tag, className, text) {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== undefined) element.textContent = safeText(text);
  return element;
}

function makeLink(url, text, className = "") {
  const link = makeElement("a", className, text);
  link.href = url || "#";
  if (/^https?:/i.test(link.href)) {
    link.target = "_blank";
    link.rel = "noopener noreferrer";
  }
  return link;
}

function renderPortfolio(data) {
  const person = data.personalInfo;
  document.title = `${person.name} | Portfolio`;
  byId("site-name").textContent = person.name;
  byId("hero-name").textContent = person.name;
  byId("hero-tagline").textContent = person.tagline;
  byId("about-heading").textContent = `Hi, I'm ${person.name} — an Information Technology student who enjoys building simple, useful websites.`;
  byId("hero-profile-image").src = person.profileImage;
  byId("hero-profile-image").alt = `Portrait of ${person.name}`;

  const about = byId("about-paragraphs");
  person.about.forEach((paragraph) => about.append(makeElement("p", "", paragraph)));

  const heroTags = byId("hero-tags");
  data.skills.slice(0, 2).flatMap((group) => group.items).slice(0, 5).forEach((skill) => {
    heroTags.append(makeElement("span", "", skill));
  });

  data.education.forEach((record) => {
    const card = makeElement("article", "info-card education-card");
    card.append(makeElement("div", "card-symbol", "🎓"));
    card.append(makeElement("h3", "", record.institution));
    card.append(makeElement("p", "", record.program));
    card.append(makeElement("p", "", record.department));
    card.append(makeElement("span", "tag", record.period));
    card.append(makeElement("p", "education-description", record.description));
    byId("education-list").append(card);
  });

  data.skills.forEach((group) => {
    const card = makeElement("article", "skill-group");
    card.append(makeElement("h3", "", group.category));
    const items = makeElement("ul", "skill-items");
    group.items.forEach((item) => items.append(makeElement("li", "skill-card", item)));
    card.append(items);
    byId("skills-list").append(card);
  });

  data.certificates.forEach((certificate) => {
    const card = makeElement("article", "info-card certificate-card");
    const imageLink = makeLink(certificate.image, "", "certificate-image-link");
    const image = makeElement("img");
    image.src = certificate.image;
    image.alt = `${certificate.title} certificate`;
    image.loading = "lazy";
    imageLink.append(image);
    card.append(imageLink, makeElement("h3", "", certificate.title));
    card.append(makeElement("p", "", `${certificate.issuer} | ${certificate.date}`));
    byId("certificate-list").append(card);
  });

  data.projects.forEach((project) => {
    const card = makeElement("article", "info-card project-card");
    card.dataset.category = project.category || "Other";
    const image = makeElement("img", "project-image");
    image.src = project.image;
    image.alt = `${project.title} preview`;
    image.loading = "lazy";
    card.append(image, makeElement("div", "project-number", "PROJECT"));
    card.append(makeElement("h3", "", project.title));
    card.append(makeElement("p", "", project.description));
    const techList = makeElement("div", "project-tech");
    project.technologies.forEach((tech) => techList.append(makeElement("span", "tag", tech)));
    card.append(techList);
    if (project.link && project.link !== "#") card.append(makeLink(project.link, "View Project →", "project-link"));
    byId("project-list").append(card);
  });

  const filters = ["All", ...new Set(data.projects.map((project) => project.category || "Other"))];
  filters.forEach((filter, index) => {
    const button = makeElement("button", `filter-btn${index === 0 ? " active" : ""}`, filter);
    button.type = "button";
    button.dataset.filter = filter;
    button.setAttribute("aria-pressed", String(index === 0));
    byId("projectFilters").append(button);
  });

  byId("contact-message").textContent = person.contactMessage;
  byId("contact-email").textContent = person.email;
  byId("contact-email").href = `mailto:${person.email}`;
  data.socialLinks.forEach((social) => {
    const link = makeLink(social.url, social.platform, "social-link");
    link.setAttribute("aria-label", social.label);
    byId("social-links").append(link);
  });
  byId("footer-text").textContent = `© ${new Date().getFullYear()} ${person.name}. ${data.footer.copyright}`;
}

function setupInteractions() {
  // Feature 1: mobile navigation toggle
  const menuButton = byId("menuBtn");
  const navLinks = byId("navLinks");
  menuButton.addEventListener("click", () => {
    const open = navLinks.classList.toggle("show");
    menuButton.textContent = open ? "✕" : "☰";
    menuButton.setAttribute("aria-expanded", String(open));
    menuButton.setAttribute("aria-label", open ? "Close navigation menu" : "Open navigation menu");
  });
  navLinks.querySelectorAll("a").forEach((link) => link.addEventListener("click", () => {
    navLinks.classList.remove("show");
    menuButton.textContent = "☰";
    menuButton.setAttribute("aria-expanded", "false");
  }));

  // Feature 2: dark/light theme toggle
  const themeButton = byId("themeBtn");
  themeButton.addEventListener("click", () => {
    const light = document.body.classList.toggle("light-theme");
    themeButton.textContent = light ? "☾" : "☀";
    themeButton.setAttribute("aria-label", light ? "Switch to dark theme" : "Switch to light theme");
  });

  // Feature 3: project category filter and search
  let activeFilter = "All";
  const search = byId("projectSearch");
  function filterProjects() {
    const query = search.value.trim().toLowerCase();
    let visible = 0;
    document.querySelectorAll(".project-card").forEach((card) => {
      const matchesFilter = activeFilter === "All" || card.dataset.category === activeFilter;
      const matchesSearch = card.textContent.toLowerCase().includes(query);
      const show = matchesFilter && matchesSearch;
      card.hidden = !show;
      if (show) visible++;
    });
    byId("no-projects").hidden = visible !== 0;
  }
  byId("projectFilters").addEventListener("click", (event) => {
    const button = event.target.closest("button[data-filter]");
    if (!button) return;
    activeFilter = button.dataset.filter;
    byId("projectFilters").querySelectorAll("button").forEach((item) => {
      const selected = item === button;
      item.classList.toggle("active", selected);
      item.setAttribute("aria-pressed", String(selected));
    });
    filterProjects();
  });
  search.addEventListener("input", filterProjects);

  // Feature 4: back-to-top button
  const backToTop = byId("backToTop");
  window.addEventListener("scroll", () => backToTop.classList.toggle("visible", window.scrollY > 350), { passive: true });
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Feature 5: active navigation link while scrolling
  const sections = document.querySelectorAll("main section[id]");
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (!entry.isIntersecting) return;
      navLinks.querySelectorAll("a").forEach((link) => {
        link.classList.toggle("active-link", link.getAttribute("href") === `#${entry.target.id}`);
      });
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach((section) => observer.observe(section));
}

async function loadPortfolio() {
  const loading = byId("loading");
  const error = byId("error");
  try {
    const response = await fetch("data/portfolio.json");
    if (!response.ok) throw new Error(`HTTP error: ${response.status}`);
    const data = await response.json();
    renderPortfolio(data);
    setupInteractions();
    byId("main-content").hidden = false;
    loading.hidden = true;
  } catch (err) {
    console.error("Portfolio loading failed:", err);
    loading.hidden = true;
    error.hidden = false;
  }
}

loadPortfolio();
