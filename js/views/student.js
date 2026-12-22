/* =========================================================
   OneIIITG — Student Profile & Academics Views
   Includes Digital ID, Timetable, 75% Attendance Tracker,
   Live SGPA/CGPA Calculator, and Course Resource Index.
   ========================================================= */

window.OneIIITG = window.OneIIITG || {};
window.OneIIITG.views = window.OneIIITG.views || {};

(function () {
  const D = window.OneIIITG.DATA;
  const store = window.OneIIITG.store;
  const ui = window.OneIIITG.ui;

  function computeSgpa(grades) {
    let totalCredits = 0;
    let totalPoints = 0;
    grades.forEach((g) => {
      const cr = Number(g.credits) || 0;
      const pts = D.gradePoints[g.grade] ?? 0;
      totalCredits += cr;
      totalPoints += cr * pts;
    });
    return {
      credits: totalCredits,
      sgpa: totalCredits > 0 ? totalPoints / totalCredits : 0
    };
  }

  function renderProfile(root) {
    const state = store.get();
    const p = state.profile;
    const { credits: curCredits, sgpa } = computeSgpa(state.grades);
    const priorCr = Number(p.priorCredits) || 0;
    const priorCg = Number(p.priorCgpa) || 0;
    const projCgpa = priorCr + curCredits > 0 ? (priorCr * priorCg + curCredits * sgpa) / (priorCr + curCredits) : sgpa;

    const attSum = D.courses.reduce(
      (acc, c) => {
        const a = state.attendance[c.code] || { attended: c.attended, total: c.total };
        return { attended: acc.attended + a.attended, total: acc.total + a.total };
      },
      { attended: 0, total: 0 }
    );
    const overallAtt = attSum.total ? (attSum.attended / attSum.total) * 100 : 100;
    const lowCourses = D.courses.filter((c) => {
      const a = state.attendance[c.code] || { attended: c.attended, total: c.total };
      return a.total > 0 && (a.attended / a.total) * 100 < 75;
    });

    const degTotal = Number(p.totalDegreeCredits) || 160;
    const earnedCredits = priorCr + curCredits;
    const degPct = Math.min(100, Math.round((earnedCredits / degTotal) * 100));

    const myEvents = D.events.filter((e) => state.rsvps.includes(e.id)).sort((a, b) => a.date.localeCompare(b.date));
    const unreadNotices = store.allNotices().filter((n) => !state.readNotices.includes(n.id)).slice(0, 4);

    root.innerHTML = `
      <div class="container">
        <header class="page-head">
          <div class="page-head-left">
            <span class="mono-label">Student Portal / Identity</span>
            <h1 class="page-title">Student Profile</h1>
            <p class="page-desc">Your academic snapshot, digital ID card, attendance status, and saved campus activity—all in one clean view.</p>
          </div>
          <div class="page-actions">
            <button type="button" class="btn" id="edit-profile-btn">Edit Demo Profile</button>
            <a href="#/academics" class="btn btn-primary">Open Academics →</a>
          </div>
        </header>

        <section class="grid-profile">
          <!-- Left Column: Digital Student ID Card -->
          <div class="id-card">
            <div class="id-card-top">
              <span class="mono-label">IIIT GUWAHATI</span>
              <span class="mono-label">STUDENT ID · DEMO</span>
            </div>
            <div class="id-card-body">
              <div class="id-identity">
                <div class="id-avatar">${ui.esc(ui.initials(p.name))}</div>
                <div>
                  <div class="id-name">${ui.esc(p.name)}</div>
                  <div class="id-roll">${ui.esc(p.rollNo)}</div>
                  <div class="text-xs muted" style="margin-top:2px;">${ui.esc(p.program)} · Batch ${ui.esc(p.batch)}</div>
                </div>
              </div>

              <div class="kv-list">
                <div class="kv-row">
                  <span class="kv-key">Branch</span>
                  <span class="kv-val">${ui.esc(p.branch)}</span>
                </div>
                <div class="kv-row">
                  <span class="kv-key">Semester</span>
                  <span class="kv-val">${ui.esc(p.semester)}</span>
                </div>
                <div class="kv-row">
                  <span class="kv-key">Email</span>
                  <span class="kv-val mono text-xs">${ui.esc(p.email)}</span>
                </div>
                <div class="kv-row">
                  <span class="kv-key">Hostel</span>
                  <span class="kv-val">${ui.esc(p.hostel)}</span>
                </div>
                <div class="kv-row">
                  <span class="kv-key">Advisor</span>
                  <span class="kv-val">${ui.esc(p.advisor)}</span>
                </div>
              </div>
            </div>
            <div class="id-barcode">
              <div class="barcode-bars" aria-hidden="true"></div>
              <span class="mono-label">VALID · ${ui.esc(p.batch)}</span>
            </div>
          </div>

          <!-- Right Column: Academic KPIs, Degree Progress, Activity -->
          <div style="display:flex;flex-direction:column;gap:20px;">
            <div class="matrix matrix-4">
              <div class="metric-cell">
                <span class="mono-label">Projected CGPA</span>
                <div class="metric-value">${projCgpa.toFixed(2)}</div>
                <div class="metric-sub">Prior: ${priorCg.toFixed(2)} (${priorCr} cr)</div>
              </div>
              <div class="metric-cell">
                <span class="mono-label">Est. SGPA</span>
                <div class="metric-value">${sgpa.toFixed(2)}</div>
                <div class="metric-sub">${curCredits} current credits</div>
              </div>
              <div class="metric-cell">
                <span class="mono-label">Attendance</span>
                <div class="metric-value" style="color:${overallAtt >= 75 ? "var(--ok)" : "var(--danger)"};">${overallAtt.toFixed(1)}%</div>
                <div class="metric-sub">${lowCourses.length ? `${lowCourses.length} course below 75%` : "All courses ≥ 75%"}</div>
              </div>
              <div class="metric-cell">
                <span class="mono-label">Unread Notices</span>
                <div class="metric-value">${store.unreadCount()}</div>
                <div class="metric-sub">${state.bookmarkedNotices.length} bookmarked</div>
              </div>
            </div>

            <!-- Degree Progress Bar -->
            <div class="panel panel-pad">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:8px;">
                <div>
                  <span class="mono-label">Degree Credit Progress (B.Tech)</span>
                  <div style="font-weight:600;margin-top:2px;">${earnedCredits} / ${degTotal} credits (incl. current semester)</div>
                </div>
                <span class="mono" style="font-weight:600;">${degPct}%</span>
              </div>
              <div class="progress">
                <div class="progress-fill is-accent" style="width:${degPct}%;"></div>
              </div>
            </div>

            <!-- Two-column quick widgets -->
            <div class="grid-2">
              <div class="panel">
                <div class="panel-head">
                  <span class="panel-title">Unread Notices</span>
                  <a href="#/notices" class="inline-link text-xs">Open Board →</a>
                </div>
                <div>
                  ${
                    unreadNotices.length
                      ? unreadNotices
                          .map(
                            (n, i) => `
                            <a href="#/notices?open=${encodeURIComponent(n.id)}" style="display:block;padding:11px 16px;${i < unreadNotices.length - 1 ? "border-bottom:1px solid var(--border-subtle);" : ""}">
                              <div style="display:flex;justify-content:space-between;gap:8px;align-items:center;">
                                <span class="badge ${ui.badgeClassForCategory(n.category)}">${ui.esc(n.category)}</span>
                                <span class="mono text-xs muted">${ui.esc(ui.formatDateShort(n.date))}</span>
                              </div>
                              <div style="font-size:0.86rem;font-weight:600;margin-top:5px;">${ui.esc(n.title)}</div>
                            </a>
                          `
                          )
                          .join("")
                      : `<div class="panel-body text-sm muted">All caught up. No unread notices.</div>`
                  }
                </div>
              </div>

              <div class="panel">
                <div class="panel-head">
                  <span class="panel-title">My Event RSVPs (${myEvents.length})</span>
                  <a href="#/calendar" class="inline-link text-xs">Calendar →</a>
                </div>
                <div>
                  ${
                    myEvents.length
                      ? myEvents
                          .slice(0, 4)
                          .map(
                            (e, i) => `
                            <a href="#/calendar" style="display:block;padding:11px 16px;${i < Math.min(4, myEvents.length) - 1 ? "border-bottom:1px solid var(--border-subtle);" : ""}">
                              <div style="display:flex;justify-content:space-between;gap:8px;">
                                <span class="mono text-xs" style="color:var(--accent);">${ui.esc(ui.formatDateShort(e.date))} · ${ui.esc(e.time)}</span>
                                <span class="badge ${ui.badgeClassForCategory(e.category)}">${ui.esc(e.category)}</span>
                              </div>
                              <div style="font-size:0.86rem;font-weight:600;margin-top:4px;">${ui.esc(e.title)}</div>
                            </a>
                          `
                          )
                          .join("")
                      : `<div class="panel-body text-sm muted">No RSVPs yet. Browse the Event Calendar to save upcoming workshops & fests.</div>`
                  }
                </div>
              </div>
            </div>

            <!-- Followed Clubs -->
            <div class="panel panel-pad">
              <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:10px;">
                <span class="panel-title">Followed Clubs (${state.followedClubs.length})</span>
                <a href="#/clubs" class="inline-link text-xs">Manage Clubs →</a>
              </div>
              <div class="chip-row">
                ${
                  state.followedClubs.length
                    ? state.followedClubs
                        .map((cid) => D.clubs.find((c) => c.id === cid))
                        .filter(Boolean)
                        .map((c) => `<a href="#/clubs" class="chip">${ui.esc(c.name)}</a>`)
                        .join("")
                    : `<span class="text-sm muted">You aren't following any clubs yet.</span>`
                }
              </div>
            </div>
          </div>
        </section>
      </div>
    `;

    root.querySelector("#edit-profile-btn").addEventListener("click", () => {
      ui.openModal({
        eyebrow: "Local Demo Profile",
        title: "Edit Student Details",
        body: `
          <form id="profile-edit-form" class="form-grid">
            <div class="field span-2">
              <label for="pf-name">Full Name</label>
              <input class="input" id="pf-name" value="${ui.esc(p.name)}" required />
            </div>
            <div class="field">
              <label for="pf-roll">Roll Number</label>
              <input class="input" id="pf-roll" value="${ui.esc(p.rollNo)}" required />
            </div>
            <div class="field">
              <label for="pf-branch">Branch</label>
              <input class="input" id="pf-branch" value="${ui.esc(p.branch)}" required />
            </div>
            <div class="field">
              <label for="pf-sem">Semester</label>
              <input class="input" id="pf-sem" value="${ui.esc(p.semester)}" required />
            </div>
            <div class="field">
              <label for="pf-hostel">Hostel / Room</label>
              <input class="input" id="pf-hostel" value="${ui.esc(p.hostel)}" />
            </div>
            <div class="field">
              <label for="pf-prior-cr">Prior Credits</label>
              <input class="input" type="number" min="0" max="200" id="pf-prior-cr" value="${ui.esc(p.priorCredits)}" />
            </div>
            <div class="field">
              <label for="pf-prior-cg">Prior CGPA</label>
              <input class="input" type="number" min="0" max="10" step="0.01" id="pf-prior-cg" value="${ui.esc(p.priorCgpa)}" />
            </div>
          </form>
        `,
        footer: `
          <button type="button" class="btn" id="pf-cancel">Cancel</button>
          <button type="button" class="btn btn-primary" id="pf-save">Save Changes</button>
        `
      });

      document.getElementById("pf-cancel").onclick = ui.closeModal;
      document.getElementById("pf-save").onclick = () => {
        store.updateProfile({
          name: document.getElementById("pf-name").value.trim() || p.name,
          rollNo: document.getElementById("pf-roll").value.trim() || p.rollNo,
          branch: document.getElementById("pf-branch").value.trim() || p.branch,
          semester: document.getElementById("pf-sem").value.trim() || p.semester,
          hostel: document.getElementById("pf-hostel").value.trim() || p.hostel,
          priorCredits: Math.max(0, Number(document.getElementById("pf-prior-cr").value) || 0),
          priorCgpa: Math.min(10, Math.max(0, Number(document.getElementById("pf-prior-cg").value) || 0))
        });
        ui.closeModal();
        ui.toast("Profile updated locally.");
        renderProfile(root);
      };
    });
  }

  function renderAcademics(root, params) {
    let activeTab = params.get("tab") || "timetable";
    if (!["timetable", "attendance", "cgpa", "courses"].includes(activeTab)) activeTab = "timetable";

    function draw() {
      const state = store.get();
      const weekdayMap = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const todayLabel = weekdayMap[new Date().getDay()];

      let bodyHtml = "";

      if (activeTab === "timetable") {
        bodyHtml = `
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:12px;flex-wrap:wrap;gap:8px;">
            <span class="mono-label">${ui.esc(state.profile.semester)} · Sample Weekly Grid</span>
            <div class="chip-row">
              <span class="badge badge-accent">Lecture</span>
              <span class="badge badge-ok">Lab</span>
              <span class="badge badge-warn">Tutorial</span>
            </div>
          </div>
          <div class="tt-scroll">
            <table class="tt-grid">
              <thead>
                <tr>
                  <th class="tt-slot-time">Slot</th>
                  ${D.timetable.days
                    .map((day) => `<th class="${day === todayLabel ? "is-today" : ""}">${day}${day === todayLabel ? " · Today" : ""}</th>`)
                    .join("")}
                </tr>
              </thead>
              <tbody>
                ${D.timetable.slots
                  .map(
                    (slot) => `
                    <tr>
                      <td class="tt-slot-time">${ui.esc(slot.time)}</td>
                      ${D.timetable.days
                        .map((day) => {
                          const item = slot[day];
                          if (!item) return `<td><span class="tt-empty">—</span></td>`;
                          const cls = item.kind === "lab" ? "type-lab" : item.kind === "tut" ? "type-tut" : "";
                          return `
                            <td>
                              <div class="tt-card ${cls}">
                                <div class="tt-card-code">${ui.esc(item.code)}</div>
                                <div class="tt-card-name">${ui.esc(item.name)}</div>
                                <div class="tt-card-room">${ui.esc(item.room)}</div>
                              </div>
                            </td>
                          `;
                        })
                        .join("")}
                    </tr>
                  `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        `;
      } else if (activeTab === "attendance") {
        bodyHtml = `
          <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:14px;flex-wrap:wrap;gap:8px;">
            <p class="text-sm muted">Click <strong>+ Present</strong> or <strong>+ Absent</strong> to simulate upcoming classes against the 75% requirement.</p>
            <span class="mono-label">Saved automatically in browser</span>
          </div>
          <div class="grid-3">
            ${D.courses
              .map((c) => {
                const rec = state.attendance[c.code] || { attended: c.attended, total: c.total };
                const info = ui.calcAttendanceAdvice(rec.attended, rec.total, 75);
                return `
                  <article class="att-item">
                    <div class="att-head">
                      <div>
                        <div class="mono text-xs" style="color:var(--accent);font-weight:600;">${ui.esc(c.code)} · ${c.credits} CR</div>
                        <div style="font-weight:600;margin-top:2px;">${ui.esc(c.name)}</div>
                      </div>
                      <div class="att-pct ${info.ok ? "is-ok" : "is-danger"}">${Math.round(info.pct)}%</div>
                    </div>

                    <div class="progress">
                      <div class="progress-fill ${info.ok ? "" : "is-danger"}" style="width:${Math.min(100, info.pct)}%;"></div>
                    </div>

                    <div style="display:flex;justify-content:space-between;font-size:0.78rem;">
                      <span class="mono">${rec.attended} / ${rec.total} attended</span>
                      <span style="color:${info.ok ? "var(--ok)" : "var(--danger)"};font-weight:500;">${ui.esc(info.msg)}</span>
                    </div>

                    <div class="att-controls" style="padding-top:6px;border-top:1px solid var(--border-subtle);">
                      <div style="display:flex;gap:6px;">
                        <button type="button" class="btn btn-xs" data-att-present="${ui.esc(c.code)}">+ Present</button>
                        <button type="button" class="btn btn-xs btn-danger" data-att-absent="${ui.esc(c.code)}">+ Absent</button>
                      </div>
                      <button type="button" class="btn btn-xs btn-ghost" data-att-reset="${ui.esc(c.code)}">Reset</button>
                    </div>
                  </article>
                `;
              })
              .join("")}
          </div>
        `;
      } else if (activeTab === "cgpa") {
        const grades = state.grades;
        const { credits: semCr, sgpa } = computeSgpa(grades);
        const priorCr = Number(state.profile.priorCredits) || 0;
        const priorCg = Number(state.profile.priorCgpa) || 0;
        const cgpa = priorCr + semCr > 0 ? (priorCr * priorCg + semCr * sgpa) / (priorCr + semCr) : sgpa;

        bodyHtml = `
          <div class="grid-aside">
            <div class="table-wrap">
              <table class="data-table">
                <thead>
                  <tr>
                    <th>Course</th>
                    <th style="width:92px;">Credits</th>
                    <th style="width:128px;">Grade</th>
                    <th style="width:76px;">Pts</th>
                    <th style="width:46px;"></th>
                  </tr>
                </thead>
                <tbody>
                  ${grades
                    .map(
                      (g, idx) => `
                      <tr>
                        <td>
                          <input class="input" style="height:30px;" data-grade-name="${idx}" value="${ui.esc(g.name)}" aria-label="Course name" />
                        </td>
                        <td>
                          <input class="input mono" style="height:30px;" type="number" min="1" max="10" data-grade-cr="${idx}" value="${ui.esc(g.credits)}" aria-label="Credits" />
                        </td>
                        <td>
                          <select class="select mono" style="height:30px;" data-grade-sel="${idx}" aria-label="Grade">
                            ${Object.keys(D.gradePoints)
                              .map((gr) => `<option value="${gr}" ${g.grade === gr ? "selected" : ""}>${gr} (${D.gradePoints[gr]})</option>`)
                              .join("")}
                          </select>
                        </td>
                        <td class="mono" style="font-weight:600;">${(Number(g.credits) || 0) * (D.gradePoints[g.grade] ?? 0)}</td>
                        <td>
                          <button type="button" class="btn btn-xs btn-ghost" data-grade-del="${idx}" aria-label="Remove course">✕</button>
                        </td>
                      </tr>
                    `
                    )
                    .join("")}
                </tbody>
              </table>
              <div style="padding:12px;border-top:1px solid var(--border);display:flex;justify-content:space-between;align-items:center;">
                <button type="button" class="btn btn-sm" id="add-grade-row">+ Add Course</button>
                <span class="mono-label">10-point scale (AA=10 .. FF=0)</span>
              </div>
            </div>

            <aside class="panel panel-pad" style="display:flex;flex-direction:column;gap:16px;">
              <div>
                <span class="mono-label">Estimated SGPA</span>
                <div class="metric-value" style="font-size:2.4rem;color:var(--accent);">${sgpa.toFixed(2)}</div>
                <div class="text-xs muted">Total semester credits: ${semCr}</div>
              </div>
              <hr class="rule" />
              <div>
                <span class="mono-label">Projected Cumulative CGPA</span>
                <div class="metric-value" style="font-size:2rem;">${cgpa.toFixed(2)}</div>
                <div class="text-xs muted">Combining ${priorCr + semCr} total credits</div>
              </div>
              <div class="form-grid" style="grid-template-columns:1fr 1fr;">
                <div class="field">
                  <label for="cg-prior-cr">Prior Credits</label>
                  <input class="input mono" id="cg-prior-cr" type="number" min="0" max="200" value="${priorCr}" />
                </div>
                <div class="field">
                  <label for="cg-prior-val">Prior CGPA</label>
                  <input class="input mono" id="cg-prior-val" type="number" min="0" max="10" step="0.01" value="${priorCg}" />
                </div>
              </div>
            </aside>
          </div>
        `;
      } else if (activeTab === "courses") {
        bodyHtml = `
          <div style="margin-bottom:12px;">
            <p class="text-sm muted">Starter layout for an IRIS <strong>GYAN</strong>-style course notes & PYQ archive. Later, links can point to Google Drive / GitHub / backend uploads.</p>
          </div>
          <div class="table-wrap">
            <table class="data-table">
              <thead>
                <tr>
                  <th>Code</th>
                  <th>Course Title</th>
                  <th>Type</th>
                  <th>Credits</th>
                  <th>Instructor & Room</th>
                  <th>Demo Resources</th>
                </tr>
              </thead>
              <tbody>
                ${D.courses
                  .map(
                    (c) => `
                    <tr>
                      <td class="mono" style="font-weight:600;color:var(--accent);">${ui.esc(c.code)}</td>
                      <td style="font-weight:600;">${ui.esc(c.name)}</td>
                      <td><span class="badge">${ui.esc(c.type)}</span></td>
                      <td class="mono">${c.credits}</td>
                      <td class="text-sm muted">${ui.esc(c.instructor)} · ${ui.esc(c.room)}</td>
                      <td>
                        <div class="chip-row">
                          ${c.resources.map((r) => `<button type="button" class="btn btn-xs" data-res-preview="${ui.esc(c.code + " — " + r)}">${ui.esc(r)}</button>`).join("")}
                        </div>
                      </td>
                    </tr>
                  `
                  )
                  .join("")}
              </tbody>
            </table>
          </div>
        `;
      }

      root.innerHTML = `
        <div class="container">
          <header class="page-head">
            <div class="page-head-left">
              <span class="mono-label">Student Portal / Academics</span>
              <h1 class="page-title">Academics Workbench</h1>
              <p class="page-desc">Timetable, 75% attendance simulator, live SGPA/CGPA predictor, and course resources—zero bloat, instant response.</p>
            </div>
            <div class="page-actions">
              <a href="#/profile" class="btn">← Student Profile</a>
            </div>
          </header>

          <div class="tabs" role="tablist" aria-label="Academics sections">
            <button type="button" class="tab-btn ${activeTab === "timetable" ? "is-active" : ""}" data-tab="timetable">Weekly Timetable</button>
            <button type="button" class="tab-btn ${activeTab === "attendance" ? "is-active" : ""}" data-tab="attendance">Attendance Tracker</button>
            <button type="button" class="tab-btn ${activeTab === "cgpa" ? "is-active" : ""}" data-tab="cgpa">SGPA / CGPA Calculator</button>
            <button type="button" class="tab-btn ${activeTab === "courses" ? "is-active" : ""}" data-tab="courses">Courses & PYQ Vault</button>
          </div>

          <section>${bodyHtml}</section>
        </div>
      `;

      // Bind sub-tabs
      root.querySelectorAll("[data-tab]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeTab = btn.getAttribute("data-tab");
          draw();
        });
      });

      // Bind attendance buttons
      root.querySelectorAll("[data-att-present]").forEach((b) => {
        b.addEventListener("click", () => {
          store.markAttendance(b.getAttribute("data-att-present"), 1, 1);
          draw();
        });
      });
      root.querySelectorAll("[data-att-absent]").forEach((b) => {
        b.addEventListener("click", () => {
          store.markAttendance(b.getAttribute("data-att-absent"), 0, 1);
          draw();
        });
      });
      root.querySelectorAll("[data-att-reset]").forEach((b) => {
        b.addEventListener("click", () => {
          store.resetAttendance(b.getAttribute("data-att-reset"));
          ui.toast("Course attendance reset to demo baseline.");
          draw();
        });
      });

      // Bind CGPA calculator
      if (activeTab === "cgpa") {
        root.querySelectorAll("[data-grade-name]").forEach((el) => {
          el.addEventListener("change", () => {
            const idx = Number(el.getAttribute("data-grade-name"));
            const next = [...store.get().grades];
            next[idx] = { ...next[idx], name: el.value };
            store.setGrades(next);
            draw();
          });
        });
        root.querySelectorAll("[data-grade-cr]").forEach((el) => {
          el.addEventListener("change", () => {
            const idx = Number(el.getAttribute("data-grade-cr"));
            const next = [...store.get().grades];
            next[idx] = { ...next[idx], credits: Math.max(1, Math.min(10, Number(el.value) || 1)) };
            store.setGrades(next);
            draw();
          });
        });
        root.querySelectorAll("[data-grade-sel]").forEach((el) => {
          el.addEventListener("change", () => {
            const idx = Number(el.getAttribute("data-grade-sel"));
            const next = [...store.get().grades];
            next[idx] = { ...next[idx], grade: el.value };
            store.setGrades(next);
            draw();
          });
        });
        root.querySelectorAll("[data-grade-del]").forEach((el) => {
          el.addEventListener("click", () => {
            const idx = Number(el.getAttribute("data-grade-del"));
            const next = store.get().grades.filter((_, i) => i !== idx);
            store.setGrades(next);
            draw();
          });
        });
        root.querySelector("#add-grade-row").addEventListener("click", () => {
          const next = [
            ...store.get().grades,
            { id: "g-" + Date.now(), code: "ELEC", name: "New Course", credits: 3, grade: "AB" }
          ];
          store.setGrades(next);
          draw();
        });
        root.querySelector("#cg-prior-cr").addEventListener("change", (e) => {
          store.updateProfile({ priorCredits: Math.max(0, Number(e.target.value) || 0) });
          draw();
        });
        root.querySelector("#cg-prior-val").addEventListener("change", (e) => {
          store.updateProfile({ priorCgpa: Math.min(10, Math.max(0, Number(e.target.value) || 0)) });
          draw();
        });
      }

      // Bind resource demo preview
      root.querySelectorAll("[data-res-preview]").forEach((btn) => {
        btn.addEventListener("click", () => {
          ui.toast("Demo placeholder: " + btn.getAttribute("data-res-preview"));
        });
      });
    }

    draw();
  }

  window.OneIIITG.views.profile = renderProfile;
  window.OneIIITG.views.academics = renderAcademics;
})();
