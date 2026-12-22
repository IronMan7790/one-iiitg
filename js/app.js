/* =========================================================
   OneIIITG — Router, Navigation, Theme & Command Palette
   Hash routing (#/home, #/profile, etc.) works everywhere—
   including opening index.html directly via file://
   ========================================================= */

(function () {
  const D = window.OneIIITG.DATA;
  const store = window.OneIIITG.store;
  const ui = window.OneIIITG.ui;
  const views = window.OneIIITG.views;

  const PUBLIC_NAV = [
    { path: "home", label: "Home" },
    { path: "departments", label: "Departments" },
    { path: "admissions", label: "Admissions" },
    { path: "research", label: "Research" }
  ];

  const STUDENT_NAV = [
    { path: "profile", label: "Profile" },
    { path: "academics", label: "Academics" },
    { path: "notices", label: "Notices", showUnread: true },
    { path: "clubs", label: "Clubs" },
    { path: "calendar", label: "Calendar" }
  ];

  const STUDENT_ROUTES = new Set(STUDENT_NAV.map((n) => n.path));

  const appEl = document.getElementById("app");
  const primaryNav = document.getElementById("primary-nav");
  const mobileNavLinks = document.getElementById("mobile-nav-links");
  const mobileDrawer = document.getElementById("mobile-drawer");
  const mobileMenuToggle = document.getElementById("mobile-menu-toggle");
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const ribbonTicker = document.getElementById("ribbon-ticker");
  const ribbonUnread = document.getElementById("ribbon-unread-link");
  const resetBtn = document.getElementById("reset-demo-data");

  function parseHash() {
    const raw = (window.location.hash || "#/home").replace(/^#\/?/, "");
    const [routePart, queryPart] = raw.split("?");
    const route = routePart && views[routePart] ? routePart : "home";
    const params = new URLSearchParams(queryPart || "");
    return { route, params };
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    themeIcon.textContent = theme === "dark" ? "☀" : "◐";
  }

  function updateRibbon() {
    const notices = store.allNotices();
    const top = notices[0];
    if (top) {
      ribbonTicker.textContent = `${top.pinned ? "◆ " : ""}${top.title}`;
    }
    const unread = store.unreadCount();
    ribbonUnread.textContent = unread > 0 ? `${unread} Unread Notices →` : "All Notices Read";
  }

  function renderNav(activeRoute) {
    const isStudent = STUDENT_ROUTES.has(activeRoute);
    const unread = store.unreadCount();

    document.querySelectorAll(".mode-tab[data-mode]").forEach((tab) => {
      const m = tab.getAttribute("data-mode");
      tab.classList.toggle("is-active", (m === "student" && isStudent) || (m === "public" && !isStudent));
    });

    const navItems = isStudent ? STUDENT_NAV : PUBLIC_NAV;
    primaryNav.innerHTML = navItems
      .map(
        (item) => `
        <a href="#/${item.path}" class="nav-link ${activeRoute === item.path ? "is-active" : ""}">
          ${ui.esc(item.label)}
          ${item.showUnread && unread > 0 ? `<span class="nav-count">${unread}</span>` : ""}
        </a>
      `
      )
      .join("");

    // Mobile drawer includes both groups cleanly
    mobileNavLinks.innerHTML = `
      <div class="mono-label mobile-section-label">Institute</div>
      ${PUBLIC_NAV.map(
        (item) => `
        <a href="#/${item.path}" class="mobile-nav-link ${activeRoute === item.path ? "is-active" : ""}">
          <span>${ui.esc(item.label)}</span>
        </a>
      `
      ).join("")}
      <div class="mono-label mobile-section-label">Student Portal</div>
      ${STUDENT_NAV.map(
        (item) => `
        <a href="#/${item.path}" class="mobile-nav-link ${activeRoute === item.path ? "is-active" : ""}">
          <span>${ui.esc(item.label)}</span>
          ${item.showUnread && unread > 0 ? `<span class="nav-count">${unread}</span>` : ""}
        </a>
      `
      ).join("")}
    `;
  }

  function renderCurrentRoute() {
    const { route, params } = parseHash();
    const isInstitute = !STUDENT_ROUTES.has(route);
    document.body.classList.toggle("mode-institute", isInstitute);
    renderNav(route);
    updateRibbon();
    views[route](appEl, params);
    mobileDrawer.hidden = true;
    mobileMenuToggle.setAttribute("aria-expanded", "false");
    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // Keep nav badge & ribbon synced whenever store updates
  store.subscribe(() => {
    const { route } = parseHash();
    renderNav(route);
    updateRibbon();
  });

  // Theme init & toggle
  applyTheme(store.get().theme);
  themeToggle.addEventListener("click", () => {
    const next = store.toggleTheme();
    applyTheme(next);
  });

  // Mobile drawer
  mobileMenuToggle.addEventListener("click", () => {
    const willOpen = mobileDrawer.hidden;
    mobileDrawer.hidden = !willOpen;
    mobileMenuToggle.setAttribute("aria-expanded", String(willOpen));
  });

  // Reset demo data
  resetBtn.addEventListener("click", () => {
    store.reset();
    applyTheme(store.get().theme);
    ui.toast("Local demo data reset to defaults.");
    renderCurrentRoute();
  });

  // =========================================================
  // Quick Command Palette (Ctrl+K or /)
  // =========================================================
  const cmdBackdrop = document.getElementById("cmd-backdrop");
  const cmdInput = document.getElementById("cmd-input");
  const cmdResults = document.getElementById("cmd-results");
  const cmdOpenBtn = document.getElementById("open-cmd-palette");
  const cmdCloseBtn = document.getElementById("cmd-close");

  let cmdIndex = 0;
  let cmdItems = [];

  function buildSearchCorpus() {
    const items = [
      { kind: "Page", title: "Home — Institute Redesign", sub: "Overview, live metrics, fests", href: "#/home" },
      { kind: "Page", title: "Departments & Faculty", sub: "CSE, ECE, Science & Math, HSS", href: "#/departments" },
      { kind: "Page", title: "Admissions", sub: "B.Tech, M.Tech, Ph.D. programs", href: "#/admissions" },
      { kind: "Page", title: "Research & Labs", sub: "Groups and project highlights", href: "#/research" },
      { kind: "Portal", title: "Student Profile & ID Card", sub: "Identity, CGPA, attendance snapshot", href: "#/profile" },
      { kind: "Portal", title: "Academics — Timetable", sub: "Weekly Mon–Fri class schedule", href: "#/academics?tab=timetable" },
      { kind: "Portal", title: "Academics — Attendance Tracker", sub: "75% calculator & class simulator", href: "#/academics?tab=attendance" },
      { kind: "Portal", title: "Academics — SGPA / CGPA Calculator", sub: "10-point live predictor", href: "#/academics?tab=cgpa" },
      { kind: "Portal", title: "Academics — Courses & PYQ Vault", sub: "Course list & resource index", href: "#/academics?tab=courses" },
      { kind: "Portal", title: "Notices & Announcements", sub: "Searchable circulars board", href: "#/notices" },
      { kind: "Portal", title: "Clubs & Gymkhana Directory", sub: "Technical, Cultural, Sports, Welfare", href: "#/clubs" },
      { kind: "Portal", title: "Campus Event Calendar", sub: "Month grid & RSVP tracker", href: "#/calendar" }
    ];

    store.allNotices().forEach((n) => {
      items.push({
        kind: "Notice",
        title: n.title,
        sub: `${n.category} · ${n.source}`,
        href: `#/notices?open=${encodeURIComponent(n.id)}`
      });
    });

    D.clubs.forEach((c) => {
      items.push({
        kind: "Club",
        title: c.name,
        sub: `${c.board} Board · ${c.tagline}`,
        href: `#/clubs?board=${encodeURIComponent(c.board)}`
      });
    });

    D.events.forEach((e) => {
      items.push({
        kind: "Event",
        title: e.title,
        sub: `${ui.formatDateShort(e.date)} · ${e.organizer}`,
        href: "#/calendar"
      });
    });

    return items;
  }

  function renderCmdResults() {
    const q = cmdInput.value.trim().toLowerCase();
    const corpus = buildSearchCorpus();
    cmdItems = corpus
      .filter((item) => {
        if (!q) return item.kind === "Page" || item.kind === "Portal";
        return `${item.kind} ${item.title} ${item.sub}`.toLowerCase().includes(q);
      })
      .slice(0, 12);

    if (cmdIndex >= cmdItems.length) cmdIndex = 0;

    if (!cmdItems.length) {
      cmdResults.innerHTML = `<div style="padding:20px;text-align:center;" class="text-sm muted">No matching pages, notices, clubs, or events.</div>`;
      return;
    }

    cmdResults.innerHTML = cmdItems
      .map(
        (item, i) => `
        <button type="button" class="cmd-item ${i === cmdIndex ? "is-active" : ""}" data-cmd-idx="${i}">
          <div>
            <div class="cmd-item-title">${ui.esc(item.title)}</div>
            <div class="cmd-item-sub">${ui.esc(item.sub)}</div>
          </div>
          <span class="badge">${ui.esc(item.kind)}</span>
        </button>
      `
      )
      .join("");

    cmdResults.querySelectorAll("[data-cmd-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const chosen = cmdItems[Number(btn.getAttribute("data-cmd-idx"))];
        if (chosen) {
          closeCmd();
          window.location.hash = chosen.href;
        }
      });
    });
  }

  function openCmd() {
    cmdBackdrop.hidden = false;
    cmdInput.value = "";
    cmdIndex = 0;
    renderCmdResults();
    cmdInput.focus();
  }

  function closeCmd() {
    cmdBackdrop.hidden = true;
  }

  cmdOpenBtn.addEventListener("click", openCmd);
  cmdCloseBtn.addEventListener("click", closeCmd);
  cmdBackdrop.addEventListener("click", (e) => {
    if (e.target === cmdBackdrop) closeCmd();
  });
  cmdInput.addEventListener("input", () => {
    cmdIndex = 0;
    renderCmdResults();
  });

  document.addEventListener("keydown", (e) => {
    const isTyping = ["INPUT", "TEXTAREA", "SELECT"].includes(document.activeElement.tagName);

    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
      e.preventDefault();
      if (cmdBackdrop.hidden) openCmd();
      else closeCmd();
      return;
    }

    if (e.key === "/" && !isTyping && cmdBackdrop.hidden) {
      e.preventDefault();
      openCmd();
      return;
    }

    if (e.key === "Escape") {
      if (!cmdBackdrop.hidden) closeCmd();
      ui.closeModal();
      return;
    }

    if (!cmdBackdrop.hidden) {
      if (e.key === "ArrowDown") {
        e.preventDefault();
        cmdIndex = (cmdIndex + 1) % Math.max(1, cmdItems.length);
        renderCmdResults();
      } else if (e.key === "ArrowUp") {
        e.preventDefault();
        cmdIndex = (cmdIndex - 1 + Math.max(1, cmdItems.length)) % Math.max(1, cmdItems.length);
        renderCmdResults();
      } else if (e.key === "Enter" && cmdItems[cmdIndex]) {
        e.preventDefault();
        const chosen = cmdItems[cmdIndex];
        closeCmd();
        window.location.hash = chosen.href;
      }
    }
  });

  // Start router
  window.addEventListener("hashchange", renderCurrentRoute);
  renderCurrentRoute();
})();
