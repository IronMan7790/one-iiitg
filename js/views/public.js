/* =========================================================
   OneIIITG — Official Institute Portal Views (IIT / INI Style)
   Home, Departments & Faculty, Admissions, Research & Labs
   Designed like Indian Government / IIT institutional portals.
   ========================================================= */

window.OneIIITG = window.OneIIITG || {};
window.OneIIITG.views = window.OneIIITG.views || {};

(function () {
  const D = window.OneIIITG.DATA;
  const store = window.OneIIITG.store;
  const ui = window.OneIIITG.ui;

  // Crisp geometric Institute Emblem SVG matching iiitg.ac.in indigo/blue/green palette
  const CREST_SVG = `
    <svg class="inst-crest" viewBox="0 0 80 80" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <circle cx="40" cy="40" r="37" fill="#FFFFFF" stroke="#262262" stroke-width="3"/>
      <circle cx="40" cy="40" r="30" fill="none" stroke="#0058b6" stroke-width="1.5" stroke-dasharray="3 2.5"/>
      <path d="M40 16 L59 27 V46 C59 56.5 49 62.5 40 65.5 C31 62.5 21 56.5 21 46 V27 L40 16 Z" fill="#262262" stroke="#3fb172" stroke-width="2"/>
      <path d="M40 24 V55 M29 36 H51 M31 44 H49" stroke="#FFFFFF" stroke-width="2" stroke-linecap="round"/>
      <circle cx="40" cy="30" r="3.5" fill="#ea8422"/>
      <path d="M29 50 Q40 56 51 50" stroke="#3fb172" stroke-width="2" fill="none"/>
    </svg>
  `;

  let fontScale = 100;
  function setFontScale(pct) {
    fontScale = Math.min(112, Math.max(90, pct));
    document.documentElement.style.fontSize = `${(16 * fontScale) / 100}px`;
  }

  function renderInstituteShell(activeRoute, innerHtml) {
    const latestNotice = store.allNotices()[0];
    const navItems = [
      { id: "home", label: "Home", href: "#/home" },
      { id: "departments", label: "Departments & Faculty", href: "#/departments" },
      { id: "admissions", label: "Admissions", href: "#/admissions" },
      { id: "research", label: "Research & Labs", href: "#/research" },
      { id: "notices", label: "Notices", href: "#/notices" },
      { id: "calendar", label: "Academic Calendar", href: "#/calendar" },
      { id: "clubs", label: "Campus Life", href: "#/clubs" }
    ];

    return `
      <div class="inst-demo-bar">Student demo with sample data. Not the official IIIT Guwahati website. <a href="https://www.iiitg.ac.in/">Go to iiitg.ac.in</a></div>
      <!-- 1. Government / INI Accessibility Strip -->
      <div class="inst-gov-bar">
        <div class="container inst-gov-inner">
          <div class="inst-gov-left">
            <span>Ministry of Education · Government of India</span>
            <span class="inst-gov-sep">|</span>
            <span>Bongora, Guwahati — 781015, Assam</span>
          </div>
          <div class="inst-gov-right">
            <a href="#/notices">Academic Notices</a>
            <span class="inst-gov-sep">|</span>
            <button type="button" class="inst-gov-btn" id="inst-theme-btn">Contrast / Theme</button>
            <span class="inst-gov-sep">|</span>
            <span aria-label="Text size controls" style="display:inline-flex;gap:3px;">
              <button type="button" class="inst-a11y-btn" id="inst-font-dec" title="Decrease font size">A-</button>
              <button type="button" class="inst-a11y-btn" id="inst-font-rst" title="Reset font size">A</button>
              <button type="button" class="inst-a11y-btn" id="inst-font-inc" title="Increase font size">A+</button>
            </span>
          </div>
        </div>
      </div>

      <!-- 2. Formal Bilingual Institute Masthead -->
      <header class="inst-masthead">
        <div class="container inst-masthead-inner">
          <a href="#/home" class="inst-identity">
            ${CREST_SVG}
            <div class="inst-titles">
              <span class="inst-hi">भारतीय सूचना प्रौद्योगिकी संस्थान गुवाहाटी</span>
              <span class="inst-en">Indian Institute of Information Technology Guwahati</span>
              <span class="inst-subtitle">An Institute of National Importance under an Act of Parliament (IIIT PPP Act, 2017)</span>
            </div>
          </a>

          <div class="inst-masthead-right">
            <div class="inst-estd-badge">
              <strong>ESTD. 2013</strong>
              <span>B.Tech · M.Tech · Ph.D.</span>
            </div>
            <div class="inst-estd-badge">
              <strong>DEMO CONCEPT</strong>
              <span>Independent Redesign</span>
            </div>
          </div>
        </div>
      </header>

      <!-- 3. Solid Navy Primary Navigation Bar -->
      <nav class="inst-nav" aria-label="Institute navigation">
        <div class="container inst-nav-inner">
          <div class="inst-nav-links">
            ${navItems
              .map(
                (item) => `
                <a href="${item.href}" class="inst-nav-link ${activeRoute === item.id ? "is-active" : ""}">
                  ${ui.esc(item.label)}
                </a>
              `
              )
              .join("")}
          </div>
          <a href="#/portal" class="inst-nav-cta">Student Portal →</a>
        </div>
      </nav>

      <!-- 4. Official Announcement Flash Strip -->
      <div class="inst-ticker">
        <div class="container inst-ticker-inner">
          <div class="inst-ticker-label">Announcements</div>
          <div class="inst-ticker-content">
            <a href="#/notices?open=${encodeURIComponent(latestNotice ? latestNotice.id : "")}" class="inst-ticker-link">
              ${latestNotice ? `${ui.esc(latestNotice.title)} (${ui.esc(ui.formatDateFull(latestNotice.date))})` : "Welcome to IIIT Guwahati"}
            </a>
            <a href="#/notices" class="inst-more-link" style="white-space:nowrap;">View All Notices →</a>
          </div>
        </div>
      </div>

      ${innerHtml}

      <!-- 5. Official Deep Navy Institute Footer -->
      <footer class="inst-footer">
        <div class="container">
          <div class="inst-footer-grid">
            <div>
              <div class="inst-footer-title">IIIT Guwahati</div>
              <p style="line-height:1.55;color:#bccae0;">
                Indian Institute of Information Technology Guwahati<br />
                Bongora, Guwahati — 781015, Assam, India
              </p>
              <p style="margin-top:10px;font-size:0.75rem;color:#93a8c4;">
                Concept redesign demo. Not affiliated with official iiitg.ac.in servers. All sample notices, faculty records, and calendar dates are demo placeholders.
              </p>
            </div>

            <div>
              <div class="inst-footer-h">Academics</div>
              <ul class="inst-footer-list">
                <li><a href="#/departments">Departments</a></li>
                <li><a href="#/admissions">Admissions (JoSAA / CCMT)</a></li>
                <li><a href="#/research">Research & Laboratories</a></li>
                <li><a href="#/calendar">Academic Calendar</a></li>
              </ul>
            </div>

            <div>
              <div class="inst-footer-h">Campus & Governance</div>
              <ul class="inst-footer-list">
                <li><a href="#/notices">Circulars & Notices</a></li>
                <li><a href="#/clubs">Students’ Gymkhana</a></li>
                <li><a href="#/contacts">Anti-Ragging & Emergency Contacts</a></li>
              </ul>
            </div>

            <div>
              <div class="inst-footer-h">Quick Portals</div>
              <ul class="inst-footer-list">
                <li><a href="#/portal">Student Portal (OneIIITG)</a></li>
                <li><a href="#/academics">Timetable & CGPA Tools</a></li>
                <li><a href="#/departments">Faculty Directory</a></li>
                <li><a href="#/placements">Placement & Career Info</a></li>
              </ul>
            </div>
          </div>

          <div class="inst-footer-bottom">
            <span>© 2026 IIIT Guwahati — Redesign Concept Demo</span>
            <span>Accessibility · Privacy · Terms · Student Portal Demo</span>
          </div>
        </div>
      </footer>
    `;
  }

  function bindShellControls(root) {
    const themeBtn = root.querySelector("#inst-theme-btn");
    if (themeBtn) {
      themeBtn.onclick = () => {
        const next = store.toggleTheme();
        document.documentElement.setAttribute("data-theme", next);
      };
    }
    const dec = root.querySelector("#inst-font-dec");
    const rst = root.querySelector("#inst-font-rst");
    const inc = root.querySelector("#inst-font-inc");
    if (dec) dec.onclick = () => setFontScale(fontScale - 5);
    if (rst) rst.onclick = () => setFontScale(100);
    if (inc) inc.onclick = () => setFontScale(fontScale + 5);
  }

  function renderHome(root) {
    const allNotices = store.allNotices();
    const heroNotices = allNotices.slice(0, 4);
    const boardNotices = allNotices.slice(0, 5);
    const today = window.OneIIITG.plan.todayIso();
    const upcomingEvents = D.events.filter((e) => e.date >= today).sort((a, b) => a.date.localeCompare(b.date)).slice(0, 5);

    const inner = `
      <!-- Institutional Hero Banner -->
      <section class="inst-hero-section">
        <div class="inst-hero-pattern" aria-hidden="true"></div>
        <div class="container inst-hero-grid">
          <div>
            <span class="inst-hero-kicker">Institute of National Importance · Assam</span>
            <h1 class="inst-hero-title">Advancing Computing, Electronics & Research in Northeast India</h1>
            <p class="inst-hero-desc">
              Founded in 2013 under the Public–Private Partnership model by the Ministry of Education, Government of India,
              IIIT Guwahati offers rigorous B.Tech, M.Tech, and Ph.D. programs across CSE, ECE, Science & Mathematics, and Humanities.
            </p>
            <div class="inst-hero-actions">
              <a href="#/admissions" class="inst-btn-gold">Admissions & Programs</a>
              <a href="#/departments" class="inst-btn-outline">Explore Departments</a>
              <a href="#/portal" class="inst-btn-outline">Student Portal ↗</a>
            </div>
          </div>

          <!-- Classic Right Notice Card on Banner -->
          <aside class="inst-hero-card">
            <div class="inst-hero-card-head">
              <span class="inst-hero-card-title">Latest Notices & Circulars</span>
              <a href="#/notices" style="font-size:0.72rem;color:#0c2340;font-weight:700;">ALL →</a>
            </div>
            <ul class="inst-hero-list">
              ${heroNotices
                .map(
                  (n, i) => `
                  <li>
                    <a href="#/notices?open=${encodeURIComponent(n.id)}">
                      <span class="inst-hero-list-meta">
                        ${i < 2 ? `<span class="inst-new-tag">NEW</span>` : ""}
                        <span>${ui.esc(ui.formatDateFull(n.date))}</span>
                        <span>· ${ui.esc(n.category)}</span>
                      </span>
                      <span style="font-size:0.84rem;font-weight:600;line-height:1.3;">${ui.esc(n.title)}</span>
                    </a>
                  </li>
                `
                )
                .join("")}
            </ul>
          </aside>
        </div>
      </section>

      <!-- Quick Access Services Strip (Classic IIT Portal Pattern) -->
      <section class="inst-quick-strip" aria-label="Quick services">
        <div class="container">
          <div class="inst-quick-grid">
            <a href="#/admissions" class="inst-quick-item">
              <div class="inst-quick-icon">AD</div>
              <div>
                <div class="inst-quick-title">Admissions</div>
                <div class="inst-quick-sub">JoSAA / CSAB · CCMT · Ph.D.</div>
              </div>
            </a>
            <a href="#/departments" class="inst-quick-item">
              <div class="inst-quick-icon">DP</div>
              <div>
                <div class="inst-quick-title">Departments & Faculty</div>
                <div class="inst-quick-sub">CSE · ECE · Math & Sci · HSS</div>
              </div>
            </a>
            <a href="#/calendar" class="inst-quick-item">
              <div class="inst-quick-icon">AC</div>
              <div>
                <div class="inst-quick-title">Academic Calendar</div>
                <div class="inst-quick-sub">Semesters, Exams & Events</div>
              </div>
            </a>
            <a href="#/portal" class="inst-quick-item">
              <div class="inst-quick-icon">SP</div>
              <div>
                <div class="inst-quick-title">Student Portal</div>
                <div class="inst-quick-sub">Profile, Attendance & CGPA</div>
              </div>
            </a>
            <a href="#/research" class="inst-quick-item">
              <div class="inst-quick-icon">RL</div>
              <div>
                <div class="inst-quick-title">Research & Labs</div>
                <div class="inst-quick-sub">Publications & Funded Projects</div>
              </div>
            </a>
            <a href="#/clubs" class="inst-quick-item">
              <div class="inst-quick-icon">SG</div>
              <div>
                <div class="inst-quick-title">Students’ Gymkhana</div>
                <div class="inst-quick-sub">4 Boards · 16+ Clubs · Fests</div>
              </div>
            </a>
            <a href="#/notices" class="inst-quick-item">
              <div class="inst-quick-icon">NC</div>
              <div>
                <div class="inst-quick-title">Notices & Tenders</div>
                <div class="inst-quick-sub">Circulars & Official Updates</div>
              </div>
            </a>
            <a href="#/placements" class="inst-quick-item">
              <div class="inst-quick-icon">CD</div>
              <div>
                <div class="inst-quick-title">Placements (CDC)</div>
                <div class="inst-quick-sub">Career & Internship Updates</div>
              </div>
            </a>
          </div>
        </div>
      </section>

      <!-- Main Official Portal Body -->
      <div class="inst-body">
        <div class="container">
          <!-- Three-Column Official Bulletin Grid -->
          <section class="inst-section inst-3col">
            <!-- Col 1: Academic & Institute Notices -->
            <div class="inst-box">
              <div class="inst-box-head">
                <span class="inst-box-title">Official Notices</span>
                <a href="#/notices">More →</a>
              </div>
              <div class="inst-box-body">
                ${boardNotices
                  .map(
                    (n) => `
                    <a href="#/notices?open=${encodeURIComponent(n.id)}" class="inst-bulletin-item">
                      <div style="font-size:0.84rem;font-weight:600;line-height:1.32;">${ui.esc(n.title)}</div>
                      <div class="mono text-xs muted" style="margin-top:4px;">${ui.esc(ui.formatDateFull(n.date))} · ${ui.esc(n.source)}</div>
                    </a>
                  `
                  )
                  .join("")}
              </div>
            </div>

            <!-- Col 2: Events & Seminars -->
            <div class="inst-box">
              <div class="inst-box-head">
                <span class="inst-box-title">Events & Seminars</span>
                <a href="#/calendar">Calendar →</a>
              </div>
              <div class="inst-box-body">
                ${upcomingEvents
                  .map((ev) => {
                    const dp = ui.dateParts(ev.date);
                    return `
                      <a href="#/calendar" class="inst-event-row">
                        <div class="inst-date-box">
                          <div class="inst-date-mon">${ui.esc(dp.mon)}</div>
                          <div class="inst-date-day">${ui.esc(dp.day)}</div>
                        </div>
                        <div>
                          <div style="font-size:0.84rem;font-weight:600;line-height:1.3;">${ui.esc(ev.title)}</div>
                          <div class="text-xs muted" style="margin-top:3px;">${ui.esc(ev.organizer)} · ${ui.esc(ev.venue)}</div>
                        </div>
                      </a>
                    `;
                  })
                  .join("")}
              </div>
            </div>

            <!-- Col 3: About / Governance Box -->
            <div class="inst-box">
              <div class="inst-box-head">
                <span class="inst-box-title">Institute Profile</span>
                <a href="#/admissions">Programs →</a>
              </div>
              <div class="inst-box-body" style="padding:16px;display:flex;flex-direction:column;gap:12px;">
                <p style="font-size:0.88rem;line-height:1.6;color:var(--inst-ink);">
                  Indian Institute of Information Technology Guwahati (IIITG) operates from its campus in Bongora near Guwahati Airport, focusing on deep undergraduate and doctoral training in information technology and allied sciences.
                </p>
                <div style="border-top:1px solid var(--inst-border);padding-top:10px;display:flex;flex-direction:column;gap:7px;font-size:0.82rem;">
                  <div style="display:flex;justify-content:space-between;">
                    <span class="muted">Act / Status</span>
                    <strong>Institute of National Importance</strong>
                  </div>
                  <div style="display:flex;justify-content:space-between;">
                    <span class="muted">Established</span>
                    <strong>2013</strong>
                  </div>
                  <div style="display:flex;justify-content:space-between;">
                    <span class="muted">Academic Model</span>
                    <strong>Monsoon & Winter Semesters</strong>
                  </div>
                  <div style="display:flex;justify-content:space-between;">
                    <span class="muted">Campus Location</span>
                    <strong>Bongora, Guwahati, Assam</strong>
                  </div>
                </div>
                <div style="margin-top:auto;padding:10px 12px;background:var(--inst-gold-soft);border-left:3px solid var(--inst-gold);font-size:0.78rem;">
                  <strong>For current students:</strong> Use the <em>Student Portal</em> button above for timetable, attendance, CGPA, and club tools.
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      <!-- Institutional Figures Band -->
      <section class="inst-stats-band">
        <div class="container inst-4col">
          <div class="inst-stat-cell">
            <div class="inst-stat-num">2013</div>
            <div class="inst-stat-label">Year Established</div>
          </div>
          <div class="inst-stat-cell">
            <div class="inst-stat-num">4</div>
            <div class="inst-stat-label">Academic Departments</div>
          </div>
          <div class="inst-stat-cell">
            <div class="inst-stat-num">16+</div>
            <div class="inst-stat-label">Gymkhana Clubs & Societies</div>
          </div>
          <div class="inst-stat-cell">
            <div class="inst-stat-num">3</div>
            <div class="inst-stat-label">Degree Levels (UG · PG · Ph.D.)</div>
          </div>
        </div>
      </section>

      <!-- Departments & Campus Life -->
      <div class="inst-body">
        <div class="container">
          <section class="inst-section">
            <div class="inst-heading-bar">
              <h2 class="inst-heading">Academic Departments</h2>
              <a href="#/departments" class="inst-more-link">Directory & Faculty →</a>
            </div>
            <div class="inst-4col">
              ${D.departments
                .map(
                  (d) => `
                  <a href="#/departments?dept=${ui.esc(d.code)}" class="inst-dept-card">
                    <span class="inst-dept-code">${ui.esc(d.code)} · ${ui.esc(d.programs)}</span>
                    <div class="inst-dept-title">${ui.esc(d.name)}</div>
                    <p class="text-sm muted" style="line-height:1.45;">${ui.esc(d.focus)}</p>
                  </a>
                `
                )
                .join("")}
            </div>
          </section>

          <section class="inst-section">
            <div class="inst-heading-bar">
              <h2 class="inst-heading">Annual Festivals & Student Life</h2>
              <a href="#/clubs" class="inst-more-link">Students’ Gymkhana →</a>
            </div>
            <div class="inst-3col">
              ${D.fests
                .map(
                  (f) => `
                  <div class="inst-box" style="padding:18px;border-top:3px solid var(--inst-gold);">
                    <div class="mono text-xs" style="color:var(--inst-navy-mid);font-weight:700;">${ui.esc(f.type)} · ${ui.esc(f.season)}</div>
                    <h3 style="font-family:var(--inst-serif);font-size:1.25rem;margin-top:6px;">${ui.esc(f.name)}</h3>
                    <p class="text-sm muted" style="margin-top:6px;line-height:1.5;">${ui.esc(f.summary)}</p>
                  </div>
                `
                )
                .join("")}
            </div>
          </section>
        </div>
      </div>
    `;

    root.innerHTML = renderInstituteShell("home", inner);
    bindShellControls(root);
  }

  function renderDepartments(root, params) {
    let activeDept = params.get("dept") || "ALL";
    let query = "";

    function draw() {
      const filteredFaculty = D.faculty.filter((f) => {
        const matchDept = activeDept === "ALL" || f.dept === activeDept;
        const q = query.trim().toLowerCase();
        const matchQ =
          !q ||
          f.name.toLowerCase().includes(q) ||
          f.area.toLowerCase().includes(q) ||
          f.dept.toLowerCase().includes(q);
        return matchDept && matchQ;
      });

      const inner = `
        <section class="inst-subpage-banner">
          <div class="container">
            <div class="inst-breadcrumb"><a href="#/home">Home</a> / Departments & Faculty</div>
            <h1 class="inst-subpage-title">Academic Departments & Faculty Directory</h1>
            <p class="inst-subpage-desc">Overview of IIIT Guwahati’s four core departments, teaching laboratories, and searchable faculty listing (demo entries shown).</p>
          </div>
        </section>

        <div class="inst-body">
          <div class="container">
            <section class="inst-2col">
              ${D.departments
                .map(
                  (d) => `
                  <article class="inst-dept-card" style="padding:20px;">
                    <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                      <span class="inst-dept-code">${ui.esc(d.code)}</span>
                      <span class="mono text-xs muted">${ui.esc(d.programs)}</span>
                    </div>
                    <h2 class="inst-dept-title" style="font-size:1.18rem;">${ui.esc(d.name)}</h2>
                    <p class="text-sm muted">${ui.esc(d.summary)}</p>
                    <div class="kv-list" style="margin-top:10px;">
                      <div class="kv-row">
                        <span class="kv-key">Key Areas</span>
                        <span class="kv-val text-sm">${ui.esc(d.focus)}</span>
                      </div>
                      <div class="kv-row">
                        <span class="kv-key">Laboratories</span>
                        <span class="kv-val text-sm">${ui.esc(d.labs.join(" · "))}</span>
                      </div>
                    </div>
                  </article>
                `
                )
                .join("")}
            </section>

            <section class="inst-section">
              <div class="inst-heading-bar">
                <h2 class="inst-heading">Faculty Directory (Sample Entries)</h2>
                <span class="mono text-xs muted">${filteredFaculty.length} LISTED</span>
              </div>

              <div class="toolbar">
                <div class="toolbar-search">
                  <input type="search" class="input" id="fac-search" placeholder="Search faculty by name, area, or department…" value="${ui.esc(query)}" />
                </div>
                <div class="chip-row">
                  ${["ALL", "CSE", "ECE", "MAT", "HSS"]
                    .map(
                      (code) => `
                      <button type="button" class="chip ${activeDept === code ? "is-active" : ""}" data-dept="${code}">
                        ${code === "ALL" ? "All Depts" : code}
                      </button>
                    `
                    )
                    .join("")}
                </div>
              </div>

              <div class="table-wrap">
                <table class="data-table">
                  <thead>
                    <tr>
                      <th>Name</th>
                      <th>Dept</th>
                      <th>Designation</th>
                      <th>Research Area</th>
                      <th>Office</th>
                      <th>Email</th>
                    </tr>
                  </thead>
                  <tbody>
                    ${
                      filteredFaculty.length
                        ? filteredFaculty
                            .map(
                              (f) => `
                              <tr>
                                <td style="font-weight:600;">${ui.esc(f.name)}</td>
                                <td><span class="badge">${ui.esc(f.dept)}</span></td>
                                <td class="muted">${ui.esc(f.role)}</td>
                                <td>${ui.esc(f.area)}</td>
                                <td class="mono text-xs">${ui.esc(f.office)}</td>
                                <td class="mono text-xs" style="color:var(--inst-navy-mid);">${ui.esc(f.email)}</td>
                              </tr>
                            `
                            )
                            .join("")
                        : `<tr><td colspan="6" style="text-align:center;padding:24px;color:var(--ink-muted);">No matching faculty entries found.</td></tr>`
                    }
                  </tbody>
                </table>
              </div>
            </section>
          </div>
        </div>
      `;

      root.innerHTML = renderInstituteShell("departments", inner);
      bindShellControls(root);

      const searchEl = root.querySelector("#fac-search");
      searchEl.addEventListener("input", (e) => {
        query = e.target.value;
        const pos = e.target.selectionStart;
        draw();
        const next = root.querySelector("#fac-search");
        if (next) {
          next.focus();
          next.setSelectionRange(pos, pos);
        }
      });

      root.querySelectorAll("[data-dept]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeDept = btn.getAttribute("data-dept");
          draw();
        });
      });
    }

    draw();
  }

  function renderAdmissions(root) {
    const inner = `
      <section class="inst-subpage-banner">
        <div class="container">
          <div class="inst-breadcrumb"><a href="#/home">Home</a> / Admissions</div>
          <h1 class="inst-subpage-title">Admissions & Academic Programs</h1>
          <p class="inst-subpage-desc">Structured admission guidelines for prospective B.Tech, M.Tech, and Ph.D. candidates.</p>
        </div>
      </section>

      <div class="inst-body">
        <div class="container">
          <section class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Program</th>
                  <th>Admission Channel</th>
                  <th>Duration</th>
                  <th>Core Eligibility</th>
                  <th>Typical Window</th>
                </tr>
              </thead>
              <tbody>
                ${D.admissions
                  .map(
                    (a) => `
                    <tr>
                      <td style="font-weight:600;">${ui.esc(a.program)}</td>
                      <td><span class="badge badge-info">${ui.esc(a.channel)}</span></td>
                      <td class="mono text-xs">${ui.esc(a.duration)}</td>
                      <td>${ui.esc(a.eligibility)}</td>
                      <td class="mono text-xs">${ui.esc(a.window)}</td>
                    </tr>
                  `
                  )
                  .join("")}
              </tbody>
            </table>
          </section>

          <section class="inst-section inst-3col">
            <div class="inst-box" style="padding:18px;border-top:3px solid var(--inst-navy);">
              <div class="mono text-xs" style="color:var(--inst-navy-mid);font-weight:700;">STAGE 01</div>
              <h3 style="font-family:var(--inst-serif);font-size:1.05rem;margin-top:6px;">Counselling & Selection</h3>
              <p class="text-sm muted" style="margin-top:6px;">Seat allotment through JoSAA/CSAB (B.Tech), CCMT (M.Tech), or institute Ph.D. selection cycles.</p>
            </div>
            <div class="inst-box" style="padding:18px;border-top:3px solid var(--inst-navy);">
              <div class="mono text-xs" style="color:var(--inst-navy-mid);font-weight:700;">STAGE 02</div>
              <h3 style="font-family:var(--inst-serif);font-size:1.05rem;margin-top:6px;">Verification & Fee Payment</h3>
              <p class="text-sm muted" style="margin-top:6px;">Centralized document checklists, fee structure tables, and scholarship announcements.</p>
            </div>
            <div class="inst-box" style="padding:18px;border-top:3px solid var(--inst-navy);">
              <div class="mono text-xs" style="color:var(--inst-navy-mid);font-weight:700;">STAGE 03</div>
              <h3 style="font-family:var(--inst-serif);font-size:1.05rem;margin-top:6px;">Campus Reporting</h3>
              <p class="text-sm muted" style="margin-top:6px;">Hostel allotment, orientation schedule, institute email activation, and course registration.</p>
            </div>
          </section>

          <section class="inst-section" style="padding:14px 18px;background:var(--inst-gold-soft);border-left:4px solid var(--inst-gold);font-size:0.86rem;">
            <strong>Official Notice Disclaimer:</strong> Always cross-check seat matrices, cutoffs, fee circulars, and deadlines with official IIIT Guwahati Senate & Admissions notifications at <code>iiitg.ac.in</code>.
          </section>
        </div>
      </div>
    `;

    root.innerHTML = renderInstituteShell("admissions", inner);
    bindShellControls(root);
  }

  function renderResearch(root) {
    const inner = `
      <section class="inst-subpage-banner">
        <div class="container">
          <div class="inst-breadcrumb"><a href="#/home">Home</a> / Research & Laboratories</div>
          <h1 class="inst-subpage-title">Research, Labs & Publications</h1>
          <p class="inst-subpage-desc">Showcasing research groups across CSE, ECE, Science & Mathematics, and HSS (demo highlight entries).</p>
        </div>
      </section>

      <div class="inst-body">
        <div class="container">
          <section class="inst-2col">
            ${D.researchHighlights
              .map(
                (r) => `
                <article class="inst-dept-card" style="padding:20px;">
                  <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                    <span class="inst-dept-code">${ui.esc(r.group)}</span>
                    <span class="mono text-xs muted">${ui.esc(r.venue)}</span>
                  </div>
                  <h2 class="inst-dept-title" style="font-size:1.1rem;margin-top:4px;">${ui.esc(r.title)}</h2>
                  <p class="text-sm muted">${ui.esc(r.summary)}</p>
                </article>
              `
              )
              .join("")}
          </section>

          <section class="inst-section inst-box" style="padding:20px;border-left:4px solid var(--inst-navy);">
            <div class="mono text-xs" style="color:var(--inst-navy-mid);font-weight:700;">FUTURE MODULE</div>
            <h3 style="font-family:var(--inst-serif);font-size:1.15rem;margin-top:6px;">Sponsored Projects & Undergraduate Research Portal</h3>
            <p class="text-sm muted" style="margin-top:6px;">
              This section can later integrate faculty project openings, funded grants, patents, and thesis repositories once connected to an institute database.
            </p>
          </section>
        </div>
      </div>
    `;

    root.innerHTML = renderInstituteShell("research", inner);
    bindShellControls(root);
  }

  window.OneIIITG.views.home = renderHome;
  window.OneIIITG.views.departments = renderDepartments;
  window.OneIIITG.views.admissions = renderAdmissions;
  window.OneIIITG.views.research = renderResearch;
})();
