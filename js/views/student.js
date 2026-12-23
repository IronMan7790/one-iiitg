/* =========================================================
   OneIIITG — Student Profile
   ========================================================= */

window.OneIIITG = window.OneIIITG || {};
window.OneIIITG.views = window.OneIIITG.views || {};

(function () {
  const D = window.OneIIITG.DATA;
  const store = window.OneIIITG.store;
  const ui = window.OneIIITG.ui;
  const plan = window.OneIIITG.plan;

  function renderProfile(root) {
    const state = store.get();
    const p = state.profile;
    const { credits: curCredits, sgpa } = plan.computeSgpa(state.grades);
    const priorCr = Number(p.priorCredits) || 0;
    const priorCg = Number(p.priorCgpa) || 0;
    const projCgpa = store.currentCgpa();
    const overallAtt = plan.pct(store.overallAttendance());
    const lowCourses = store.courses().filter((c) => plan.pct(store.attendanceOf(c.code)) < 75);

    const degTotal = Number(p.totalDegreeCredits) || 160;
    const earnedCredits = priorCr + curCredits;
    const degPct = Math.min(100, Math.round((earnedCredits / degTotal) * 100));

    const myEvents = D.events.filter((e) => state.rsvps.includes(e.id) && e.date >= plan.todayIso()).sort((a, b) => a.date.localeCompare(b.date));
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
                  <span class="kv-key">Section</span>
                  <span class="kv-val">S${state.plan.semester / 2}${state.plan.section} · Lab G${state.plan.semester / 2}${state.plan.group}</span>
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
              <select class="select" id="pf-branch">${Object.keys(D.branches).map((b) => `<option ${b === state.plan.branch ? "selected" : ""}>${b}</option>`).join("")}</select>
            </div>
            <div class="field">
              <label for="pf-sem">Semester</label>
              <select class="select" id="pf-sem">${Object.keys(D.semesters).map((s) => `<option value="${s}" ${Number(s) === state.plan.semester ? "selected" : ""}>Semester ${D.semesters[s]}</option>`).join("")}</select>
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
        const val = (id) => document.getElementById(id).value.trim();
        const cr = val("pf-prior-cr");
        const cg = val("pf-prior-cg");
        const patch = { name: val("pf-name") || p.name, rollNo: val("pf-roll") || p.rollNo, hostel: val("pf-hostel") || p.hostel };
        // Only send credits and CGPA if edited, so switching semester can load its own values.
        if (cr !== String(p.priorCredits)) patch.priorCredits = Math.max(0, Number(cr) || 0);
        if (cg !== String(p.priorCgpa)) patch.priorCgpa = Math.min(10, Math.max(0, Number(cg) || 0));
        if (!store.setPlan({ branch: val("pf-branch"), semester: Number(val("pf-sem")) }) || !store.updateProfile(patch)) return;
        ui.closeModal();
        ui.toast("Profile updated locally.");
        renderProfile(root);
      };
    });
  }

  window.OneIIITG.views.profile = renderProfile;
})();
