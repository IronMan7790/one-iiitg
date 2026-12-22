/* =========================================================
   OneIIITG — Dual-Mode Router, Notion/IRIS Student Sidebar,
   Official Institute Mode, Theme Toggle & Command Palette
   ========================================================= */

(function () {
  const D = window.OneIIITG.DATA;
  const store = window.OneIIITG.store;
  const ui = window.OneIIITG.ui;
  const views = window.OneIIITG.views;

  const PUBLIC_ROUTES = new Set(["home", "departments", "admissions", "research"]);

  // Grouped Notion / Slack / IRIS-style Student Portal sidebar
  const SIDEBAR_GROUPS = [
    {
      label: "My Space",
      items: [
        { path: "portal", label: "Home Feed", icon: "⌂" },
        { path: "profile", label: "Student Profile", icon: "◎" },
        { path: "academics", label: "Academics", icon: "▤" },
        { path: "excluded", label: "Excluded Rules", icon: "⊘" }
      ]
    },
    {
      label: "Campus Groups",
      items: [
        { path: "notices", label: "Announcements", icon: "◈", badgeKey: "unread", alert: true },
        { path: "circulars", label: "Admin & Library", icon: "▤" },
        { path: "utilities", label: "Utilities & Alerts", icon: "⚡" },
        { path: "welfare", label: "Welfare & Care", icon: "♡" },
        { path: "market", label: "Buy & Sell", icon: "◫", badgeKey: "market" },
        { path: "lostfound", label: "Lost & Found", icon: "⌕", badgeKey: "lostfound" },
        { path: "mess", label: "Mess & Hostel", icon: "◷", badgeKey: "issues" }
      ]
    },
    {
      label: "Career",
      items: [
        { path: "placements", label: "Placements Info", icon: "▣", badgeKey: "placements" },
        { path: "internships", label: "Internship Info", icon: "◇", badgeKey: "internships" },
        { path: "scholarships", label: "Scholarships", icon: "◎" }
      ]
    },
    {
      label: "Events & Clubs",
      items: [
        { path: "external", label: "IIT / IIM Invites", icon: "★", badgeKey: "external" },
        { path: "fests", label: "Fests & E-Cell", icon: "✦" },
        { path: "clubs", label: "Clubs & Gymkhana", icon: "◉" },
        { path: "calendar", label: "Event Calendar", icon: "▦" }
      ]
    }
  ];

  function getBadgeMap() {
    return {
      unread: store.unreadCount(),
      market: store.allMarketItems().filter((m) => !m.sold).length,
      lostfound: store.allLostFound().filter((x) => !x.resolved).length,
      issues: store.allHostelIssues().filter((x) => x.status !== "Resolved").length,
      placements: store.allPlacements().length,
      internships: store.allInternships().length,
      external: store.allExternalEvents().length
    };
  }

  function findNavMeta(route) {
    for (const g of SIDEBAR_GROUPS) {
      const hit = g.items.find((i) => i.path === route);
      if (hit) return { group: g.label, label: hit.label };
    }
    return { group: "Student Portal", label: "Home Feed" };
  }

  const appEl = document.getElementById("app");
  const themeIcon = document.getElementById("theme-icon");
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
    if (themeIcon) themeIcon.textContent = theme === "dark" ? "☀" : "◐";
  }

  function buildStudentShellHtml(activeRoute) {
    const state = store.get();
    const p = state.profile;
    const badges = getBadgeMap();
    const meta = findNavMeta(activeRoute);

    return `
      <div class="sp-shell">
        <div class="sp-backdrop" id="sp-backdrop"></div>

        <aside class="sp-sidebar" id="sp-sidebar" aria-label="Student Portal navigation">
          <div class="sp-sb-brand">
            <a href="#/portal" class="sp-brand-link">
              <span class="sp-logo">IG</span>
              <span>
                <span class="sp-brand-title">OneIIITG</span>
                <span class="sp-brand-sub">Student Portal</span>
              </span>
            </a>
            <button type="button" class="sp-sb-close" id="sp-sb-close" aria-label="Close sidebar">✕</button>
          </div>

          <div class="sp-sb-search-wrap">
            <button type="button" class="sp-sb-search" id="sp-cmd-btn">
              <span>Search portal…</span>
              <kbd>Ctrl K</kbd>
            </button>
          </div>

          <nav class="sp-sb-nav" id="sp-sb-nav">
            ${SIDEBAR_GROUPS.map(
              (group) => `
              <div class="sp-group">
                <div class="sp-group-label">${ui.esc(group.label)}</div>
                ${group.items
                  .map((item) => {
                    const count = item.badgeKey ? badges[item.badgeKey] : 0;
                    return `
                      <a href="#/${item.path}" class="sp-nav-item ${activeRoute === item.path ? "is-active" : ""}">
                        <span class="sp-nav-left">
                          <span class="sp-nav-icon" aria-hidden="true">${item.icon}</span>
                          <span class="sp-nav-text">${ui.esc(item.label)}</span>
                        </span>
                        ${
                          count > 0
                            ? `<span class="sp-nav-badge ${item.alert ? "is-alert" : ""}">${count}</span>`
                            : ""
                        }
                      </a>
                    `;
                  })
                  .join("")}
              </div>
            `
            ).join("")}
          </nav>

          <div class="sp-sb-footer">
            <a href="#/profile" class="sp-user-mini">
              <span class="sp-user-avatar">${ui.esc(ui.initials(p.name))}</span>
              <span style="min-width:0;">
                <div class="sp-user-name">${ui.esc(p.name)}</div>
                <div class="sp-user-roll">${ui.esc(p.rollNo)} · ${ui.esc(store.currentCgpa().toFixed(2))} CGPA</div>
              </span>
            </a>
            <div class="sp-sb-actions">
              <a href="#/home" class="sp-sb-btn" title="Back to official IIITG Institute site">← Institute</a>
              <button type="button" class="sp-sb-btn" id="sp-theme-btn">${state.theme === "dark" ? "☀ Light" : "◐ Dark"}</button>
            </div>
            <button type="button" class="sp-sb-btn" id="sp-reset-btn" style="width:100%;font-size:0.7rem;">Reset local demo data</button>
          </div>
        </aside>

        <div class="sp-main">
          <header class="sp-topbar">
            <div class="sp-topbar-left">
              <button type="button" class="sp-menu-btn" id="sp-menu-btn" aria-label="Open menu">☰</button>
              <div class="sp-crumb">
                <span class="sp-crumb-group">${ui.esc(meta.group)}</span>
                <span class="sp-crumb-sep">/</span>
                <span class="sp-crumb-page">${ui.esc(meta.label)}</span>
              </div>
            </div>
            <div class="sp-topbar-right">
              <span class="sp-demo-tag">LOCAL DEMO DATA</span>
              <button type="button" class="btn btn-sm" id="sp-top-cmd">Search <kbd>Ctrl K</kbd></button>
            </div>
          </header>

          <div class="sp-content" id="sp-outlet"></div>
        </div>
      </div>
    `;
  }

  function refreshSidebarBadges(activeRoute) {
    const navEl = document.getElementById("sp-sb-nav");
    if (!navEl) return;
    const badges = getBadgeMap();
    navEl.querySelectorAll("a.sp-nav-item").forEach((a) => {
      const hrefPath = (a.getAttribute("href") || "").replace(/^#\//, "");
      a.classList.toggle("is-active", hrefPath === activeRoute);
      let meta = null;
      for (const g of SIDEBAR_GROUPS) {
        const hit = g.items.find((i) => i.path === hrefPath);
        if (hit) meta = hit;
      }
      if (!meta || !meta.badgeKey) return;
      const count = badges[meta.badgeKey];
      let badgeEl = a.querySelector(".sp-nav-badge");
      if (count > 0) {
        if (!badgeEl) {
          badgeEl = document.createElement("span");
          badgeEl.className = "sp-nav-badge" + (meta.alert ? " is-alert" : "");
          a.appendChild(badgeEl);
        }
        badgeEl.textContent = String(count);
      } else if (badgeEl) {
        badgeEl.remove();
      }
    });
  }

  function bindStudentShell() {
    const closeDrawer = () => document.body.classList.remove("sp-drawer-open");
    const openDrawer = () => document.body.classList.add("sp-drawer-open");

    const menuBtn = document.getElementById("sp-menu-btn");
    const closeBtn = document.getElementById("sp-sb-close");
    const backdrop = document.getElementById("sp-backdrop");
    if (menuBtn) menuBtn.onclick = openDrawer;
    if (closeBtn) closeBtn.onclick = closeDrawer;
    if (backdrop) backdrop.onclick = closeDrawer;

    const cmd1 = document.getElementById("sp-cmd-btn");
    const cmd2 = document.getElementById("sp-top-cmd");
    if (cmd1) cmd1.onclick = openCmd;
    if (cmd2) cmd2.onclick = openCmd;

    const themeBtn = document.getElementById("sp-theme-btn");
    if (themeBtn) {
      themeBtn.onclick = () => {
        const next = store.toggleTheme();
        applyTheme(next);
        themeBtn.textContent = next === "dark" ? "☀ Light" : "◐ Dark";
      };
    }

    const rBtn = document.getElementById("sp-reset-btn");
    if (rBtn) {
      rBtn.onclick = () => {
        store.reset();
        applyTheme(store.get().theme);
        ui.toast("Local demo data reset to defaults.");
        renderCurrentRoute();
      };
    }
  }

  function renderCurrentRoute() {
    const { route, params } = parseHash();
    const isInstitute = PUBLIC_ROUTES.has(route);

    document.body.classList.remove("sp-drawer-open");
    document.body.classList.toggle("mode-institute", isInstitute);
    document.body.classList.toggle("mode-student", !isInstitute);

    if (isInstitute) {
      views[route](appEl, params);
    } else {
      appEl.innerHTML = buildStudentShellHtml(route);
      bindStudentShell();
      const outlet = document.getElementById("sp-outlet");
      views[route](outlet, params);
    }

    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // Keep sidebar badges in sync whenever store updates
  store.subscribe(() => {
    const { route } = parseHash();
    if (!PUBLIC_ROUTES.has(route)) refreshSidebarBadges(route);
  });

  // Theme init
  applyTheme(store.get().theme);

  // Legacy footer reset button (kept safe even if hidden)
  if (resetBtn) {
    resetBtn.addEventListener("click", () => {
      store.reset();
      applyTheme(store.get().theme);
      ui.toast("Local demo data reset to defaults.");
      renderCurrentRoute();
    });
  }

  // =========================================================
  // Global Command Palette (Ctrl+K or /)
  // Searches EVERY institute page, campus group, career board,
  // external IIT/IIM event, notice, club, and listing!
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
      // Pages
      { kind: "Portal", title: "Home Feed", sub: "Daily classes, mess menu, unread notices, highlights", href: "#/portal" },
      { kind: "Portal", title: "Student Profile & ID Card", sub: "Identity, CGPA, degree progress", href: "#/profile" },
      { kind: "Portal", title: "Academics — Timetable", sub: "Weekly Mon–Fri class grid", href: "#/academics?tab=timetable" },
      { kind: "Portal", title: "Academics — Attendance Tracker", sub: "75% calculator & class simulator", href: "#/academics?tab=attendance" },
      { kind: "Portal", title: "Academics — SGPA / CGPA Calculator", sub: "10-point live predictor", href: "#/academics?tab=cgpa" },
      { kind: "Portal", title: "Academics — Courses & PYQ Vault", sub: "Notes & PYQ archive", href: "#/academics?tab=courses" },
      { kind: "Group", title: "Announcements / Notices", sub: "Academic, Gymkhana, Hostel & Urgent circulars", href: "#/notices" },
      { kind: "Group", title: "Buy & Sell Marketplace", sub: "Cycles, books, coolers, gadgets", href: "#/market" },
      { kind: "Group", title: "Lost & Found", sub: "Missing ID cards, bottles, earphones", href: "#/lostfound" },
      { kind: "Group", title: "Mess Menu & Hostel Issues", sub: "Weekly B/L/S/D menu & maintenance board", href: "#/mess" },
      { kind: "Career", title: "Placements Info", sub: "Drives & auto CGPA eligibility checker", href: "#/placements" },
      { kind: "Career", title: "Internship Info", sub: "On/Off-campus, IIT research, remote roles", href: "#/internships" },
      { kind: "Career", title: "Scholarships & Fellowships", sub: "NSP, IndiaAI, Aspire, bursaries (stub)", href: "#/scholarships" },
      { kind: "Group", title: "Admin, Registration & Library", sub: "Holiday list, ID cards, doctor schedule (stub)", href: "#/circulars" },
      { kind: "Group", title: "Utilities & Campus Alerts", sub: "Water supply, Wi-Fi, traffic, warden (stub)", href: "#/utilities" },
      { kind: "Group", title: "Welfare & Mental Health", sub: "Tele MANAS, mindfulness, drives (stub)", href: "#/welfare" },
      { kind: "Events", title: "IIITG Fests & E-Cell", sub: "Yuvaan, INIZIO, Entropy, galleries (stub)", href: "#/fests" },
      { kind: "Portal", title: "Excluded Mail Rules", sub: "Private/grade email filter policy", href: "#/excluded" },
      { kind: "Events", title: "IIT / IIM / External Invites", sub: "Inter-college hackathons, fests & case comps", href: "#/external" },
      { kind: "Events", title: "Clubs & Gymkhana Directory", sub: "Technical, Cultural, Sports, Welfare", href: "#/clubs" },
      { kind: "Events", title: "Campus Event Calendar", sub: "Month grid & RSVP tracking", href: "#/calendar" },
      { kind: "Institute", title: "Institute Home (iiitg.ac.in theme)", sub: "Official public redesign", href: "#/home" },
      { kind: "Institute", title: "Departments & Faculty", sub: "CSE, ECE, Science & Math, HSS", href: "#/departments" },
      { kind: "Institute", title: "Admissions", sub: "B.Tech, M.Tech, Ph.D.", href: "#/admissions" },
      { kind: "Institute", title: "Research & Labs", sub: "Publications & labs", href: "#/research" }
    ];

    store.allNotices().forEach((n) => {
      items.push({ kind: "Notice", title: n.title, sub: `${n.category} · ${n.source}`, href: `#/notices?open=${encodeURIComponent(n.id)}` });
    });
    store.allMarketItems().forEach((m) => {
      items.push({ kind: "Sell", title: `${m.title} (₹${m.price})`, sub: `${m.category} · ${m.hostel}`, href: "#/market" });
    });
    store.allLostFound().forEach((lf) => {
      items.push({ kind: lf.kind, title: lf.title, sub: lf.location, href: "#/lostfound" });
    });
    store.allPlacements().forEach((pl) => {
      items.push({ kind: "Placement", title: `${pl.company} — ${pl.role}`, sub: `${pl.ctc} · Min ${pl.minCgpa} CGPA`, href: "#/placements" });
    });
    store.allInternships().forEach((i) => {
      items.push({ kind: "Intern", title: `${i.org} — ${i.role}`, sub: `${i.type} · ${i.stipend}`, href: "#/internships" });
    });
    store.allExternalEvents().forEach((ev) => {
      items.push({ kind: "External", title: `${ev.host}: ${ev.eventName}`, sub: `${ev.category} · ${ev.prize}`, href: "#/external" });
    });
    D.clubs.forEach((c) => {
      items.push({ kind: "Club", title: c.name, sub: `${c.board} Board · ${c.tagline}`, href: `#/clubs?board=${encodeURIComponent(c.board)}` });
    });
    D.events.forEach((e) => {
      items.push({ kind: "Event", title: e.title, sub: `${ui.formatDateShort(e.date)} · ${e.organizer}`, href: "#/calendar" });
    });

    return items;
  }

  function renderCmdResults() {
    const q = cmdInput.value.trim().toLowerCase();
    const corpus = buildSearchCorpus();
    cmdItems = corpus
      .filter((item) => {
        if (!q) return ["Portal", "Group", "Career", "Events"].includes(item.kind);
        return `${item.kind} ${item.title} ${item.sub}`.toLowerCase().includes(q);
      })
      .slice(0, 14);

    if (cmdIndex >= cmdItems.length) cmdIndex = 0;

    if (!cmdItems.length) {
      cmdResults.innerHTML = `<div style="padding:20px;text-align:center;" class="text-sm muted">No matching pages, groups, notices, or events.</div>`;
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

  if (cmdOpenBtn) cmdOpenBtn.addEventListener("click", openCmd);
  if (cmdCloseBtn) cmdCloseBtn.addEventListener("click", closeCmd);
  if (cmdBackdrop) {
    cmdBackdrop.addEventListener("click", (e) => {
      if (e.target === cmdBackdrop) closeCmd();
    });
  }
  if (cmdInput) {
    cmdInput.addEventListener("input", () => {
      cmdIndex = 0;
      renderCmdResults();
    });
  }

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
      document.body.classList.remove("sp-drawer-open");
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
