/* =========================================================
   OneIIITG — Router, portal navigation, theme and quick search
   ========================================================= */

(function () {
  const D = window.OneIIITG.DATA;
  const store = window.OneIIITG.store;
  const ui = window.OneIIITG.ui;
  const views = window.OneIIITG.views;

  const PUBLIC_ROUTES = new Set(["home", "departments", "admissions", "research"]);

  const SIDEBAR_GROUPS = [
    {
      label: "Study",
      items: [
        { path: "portal", label: "Home", icon: "⌂" },
        { path: "academics", label: "Academics", icon: "▤" },
        { path: "exams", label: "Exams & Marks", icon: "✎", badgeKey: "exams", alert: true },
        { path: "library", label: "Papers & Notes", icon: "▥" },
        { path: "notices", label: "Notices", icon: "◈", badgeKey: "unread", alert: true },
        { path: "calendar", label: "Event Calendar", icon: "▦" }
      ]
    },
    {
      label: "Campus life",
      items: [
        { path: "mess", label: "Mess & Hostel", icon: "◷" },
        { path: "lostfound", label: "Lost & Found", icon: "⌕", badgeKey: "lostfound" },
        { path: "market", label: "Buy & Sell", icon: "◫", badgeKey: "market" },
        { path: "cabs", label: "Share a Cab", icon: "⇄", badgeKey: "cabs" },
        { path: "clubs", label: "Clubs", icon: "◉" },
        { path: "contacts", label: "Contacts", icon: "✆" }
      ]
    },
    {
      label: "Career",
      items: [
        { path: "placements", label: "Placements", icon: "▣" },
        { path: "internships", label: "Internships", icon: "◇" },
        { path: "external", label: "Hackathons & Fests", icon: "★" }
      ]
    }
  ];

  const BOTTOM_NAV = [
    { path: "portal", label: "Home", icon: "⌂" },
    { path: "academics", label: "Classes", icon: "▤" },
    { path: "exams", label: "Exams", icon: "✎" },
    { path: "mess", label: "Mess", icon: "◷" }
  ];

  // Old links to pages that were merged into others
  const REDIRECTS = {
    circulars: "notices",
    utilities: "mess",
    welfare: "contacts",
    scholarships: "internships",
    fests: "calendar",
    excluded: "portal"
  };

  function getBadgeMap() {
    return {
      unread: store.unreadCount(),
      exams: store.examUnread(),
      market: store.allMarketItems().filter((m) => !m.sold).length,
      lostfound: store.allLostFound().filter((x) => !x.resolved).length,
      cabs: store.allCabs().length
    };
  }

  function findNavMeta(route) {
    for (const g of SIDEBAR_GROUPS) {
      const hit = g.items.find((i) => i.path === route);
      if (hit) return { group: g.label, label: hit.label };
    }
    return { group: "Me", label: "Profile" };
  }

  const appEl = document.getElementById("app");

  function parseHash() {
    const raw = (window.location.hash || "#/home").replace(/^#\/?/, "");
    const [routePart, queryPart] = raw.split("?");
    const name = REDIRECTS[routePart] || routePart;
    const route = Object.prototype.hasOwnProperty.call(views, name) ? name : "home";
    const params = new URLSearchParams(queryPart || "");
    return { route, params };
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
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
                      <a href="#/${item.path}" class="sp-nav-item ${activeRoute === item.path ? "is-active" : ""}" ${activeRoute === item.path ? `aria-current="page"` : ""}>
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
            <button type="button" class="sp-sb-btn" id="sp-reset-btn" style="width:100%;font-size:0.7rem;">Reset demo data</button>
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
              <span class="sp-demo-tag">Demo data</span>
              <button type="button" class="btn btn-sm" id="sp-top-cmd">Search <kbd>Ctrl K</kbd></button>
            </div>
          </header>

          <div class="sp-content" id="sp-outlet"></div>
        </div>

        <nav class="sp-bottom" aria-label="Main pages">
          ${BOTTOM_NAV.map((i) => `<a href="#/${i.path}" class="${activeRoute === i.path ? "is-active" : ""}"><span aria-hidden="true">${i.icon}</span>${i.label}</a>`).join("")}
          <button type="button" id="sp-more"><span aria-hidden="true">☰</span>More</button>
        </nav>
      </div>
    `;
  }

  function refreshSidebar() {
    const badges = getBadgeMap();
    SIDEBAR_GROUPS.flatMap((g) => g.items).forEach((item) => {
      const link = item.badgeKey && document.querySelector(`.sp-nav-item[href="#/${item.path}"]`);
      if (!link) return;
      const old = link.querySelector(".sp-nav-badge");
      if (old) old.remove();
      const count = badges[item.badgeKey];
      if (count) link.insertAdjacentHTML("beforeend", `<span class="sp-nav-badge ${item.alert ? "is-alert" : ""}">${count}</span>`);
    });
    const { profile } = store.get();
    const name = document.querySelector(".sp-user-name");
    if (name) {
      name.textContent = profile.name;
      document.querySelector(".sp-user-roll").textContent = `${profile.rollNo} · ${store.currentCgpa().toFixed(2)} CGPA`;
      document.querySelector(".sp-user-avatar").textContent = ui.initials(profile.name);
    }
  }

  function bindStudentShell() {
    const closeDrawer = () => document.body.classList.remove("sp-drawer-open");
    const openDrawer = () => document.body.classList.add("sp-drawer-open");

    const menuBtn = document.getElementById("sp-menu-btn");
    const closeBtn = document.getElementById("sp-sb-close");
    const backdrop = document.getElementById("sp-backdrop");
    if (menuBtn) menuBtn.onclick = openDrawer;
    document.getElementById("sp-more").onclick = openDrawer;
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
      rBtn.onclick = () =>
        ui.confirmModal({
          title: "Reset everything?",
          text: "This deletes your posts, attendance marks, tasks and settings in this browser, and brings back the sample data.",
          action: "Reset",
          onConfirm: () => {
            store.reset();
            applyTheme(store.get().theme);
            ui.toast("Demo data reset.");
            renderCurrentRoute();
          }
        });
    }
  }

  function renderCurrentRoute() {
    const { route, params } = parseHash();
    const isInstitute = PUBLIC_ROUTES.has(route);
    const oldNav = document.getElementById("sp-sb-nav");
    const navScroll = oldNav ? oldNav.scrollTop : 0;

    ui.closeModal();
    closeCmd();
    document.title = isInstitute ? "IIIT Guwahati (student demo)" : `${findNavMeta(route).label} · OneIIITG`;
    document.body.classList.remove("sp-drawer-open");
    document.body.classList.toggle("mode-institute", isInstitute);
    document.body.classList.toggle("mode-student", !isInstitute);

    if (isInstitute) {
      views[route](appEl, params);
    } else {
      appEl.innerHTML = buildStudentShellHtml(route);
      bindStudentShell();
      document.getElementById("sp-sb-nav").scrollTop = navScroll;
      const outlet = document.getElementById("sp-outlet");
      views[route](outlet, params);
    }

    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // Keep sidebar badges in sync whenever store updates
  store.subscribe(() => {
    const { route } = parseHash();
    if (!PUBLIC_ROUTES.has(route)) refreshSidebar();
  });

  // Theme init
  applyTheme(store.get().theme);

  // =========================================================
  // Global Command Palette (Ctrl+K or /)
  // Searches pages, courses, papers, notices, events and posts
  // =========================================================
  const cmdBackdrop = document.getElementById("cmd-backdrop");
  const cmdInput = document.getElementById("cmd-input");
  const cmdResults = document.getElementById("cmd-results");
  const cmdCloseBtn = document.getElementById("cmd-close");

  let cmdIndex = 0;
  let cmdItems = [];

  function buildSearchCorpus() {
    const items = [
      ...SIDEBAR_GROUPS.flatMap((g) => g.items.map((i) => ({ kind: "Page", title: i.label, sub: g.label, href: `#/${i.path}` }))),
      { kind: "Page", title: "My Profile", sub: "ID card, branch, semester, group", href: "#/profile" },
      { kind: "Page", title: "Attendance", sub: "75% rule, how many classes can I miss, bunk planner", href: "#/academics?tab=attendance" },
      { kind: "Page", title: "All my marks", sub: "Quiz 1, Mid-Sem, Quiz 2, End-Sem and labs", href: "#/exams?tab=overview" },
      { kind: "Page", title: "CGPA planner", sub: "SGPA calculator and target CGPA", href: "#/academics?tab=cgpa" },
      { kind: "Page", title: "Ask for a paper", sub: "Requests from students", href: "#/library?tab=requests" },
      { kind: "Institute", title: "Institute Home", sub: "Public website", href: "#/home" },
      { kind: "Institute", title: "Departments & Faculty", sub: "CSE, ECE, Science & Math, HSS", href: "#/departments" },
      { kind: "Institute", title: "Admissions", sub: "B.Tech, M.Tech, Ph.D.", href: "#/admissions" },
      { kind: "Institute", title: "Research & Labs", sub: "Publications and labs", href: "#/research" }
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
    const exams = window.OneIIITG.exams;
    store.courses().forEach((c) =>
      exams.forCourse(c, store.get().plan).forEach((x) => {
        items.push({ kind: "Exam", title: `${c.code} ${x.name}`, sub: `${c.name} · seating, question paper, marks`, href: `#/exams?code=${c.code}&exam=${x.id}` });
      })
    );
    D.catalog.forEach((c) => {
      items.push({ kind: "Course", title: `${c.code} ${c.name}`, sub: `Papers and notes · ${c.topics.join(", ")}`, href: `#/library?code=${c.code}` });
    });
    store.allLibrary().forEach((x) => {
      items.push({ kind: x.type, title: `${x.code} ${x.title}`, sub: String(x.year), href: `#/library?code=${x.code}&open=${encodeURIComponent(x.id)}` });
    });
    D.contacts.forEach((c) => {
      items.push({ kind: "Contact", title: c.name, sub: c.phone, href: "#/contacts" });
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
        if (!q) return item.kind === "Page";
        const hay = `${item.kind} ${item.title} ${item.sub}`.toLowerCase();
        return q.split(/\s+/).every((w) => hay.includes(w));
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
      else ui.closeModal();
      document.body.classList.remove("sp-drawer-open");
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

  // The skip link must not change the hash, because the hash is the page address
  document.querySelector(".skip-link").addEventListener("click", (e) => {
    e.preventDefault();
    const target = document.getElementById("sp-outlet") || appEl;
    target.setAttribute("tabindex", "-1");
    target.focus();
  });

  // Start router
  window.addEventListener("hashchange", renderCurrentRoute);
  renderCurrentRoute();
})();
