/* =========================================================
   OneIIITG — Career & External Events Views
   Views: placements (Placements Info + CGPA eligibility),
          internships (On/Off-campus, Research/IITs, Remote),
          external (IIT / IIM / NIT events inviting IIITG)
   ========================================================= */

window.OneIIITG = window.OneIIITG || {};
window.OneIIITG.views = window.OneIIITG.views || {};

(function () {
  const store = window.OneIIITG.store;
  const ui = window.OneIIITG.ui;

  const plan = window.OneIIITG.plan;

  // Every reason the student cannot apply. Empty list = eligible.
  function whyNotEligible(d) {
    const { branch } = store.get().plan;
    const year = (String(d.batch).match(/\d{4}/) || [])[0];
    const reasons = [];
    if (year && Number(year) !== store.gradYear()) reasons.push(`Only for the ${year} batch`);
    if (!d.branches.includes(branch)) reasons.push(`Not open to ${branch}`);
    if (store.currentCgpa() < Number(d.minCgpa)) reasons.push(`Needs ${Number(d.minCgpa).toFixed(1)} CGPA`);
    if (d.deadline < plan.todayIso()) reasons.push("Deadline has passed");
    return reasons;
  }

  /* ---------------------------------------------------------
     PLACEMENTS INFO (CDC Drives + Auto Eligibility Check)
     --------------------------------------------------------- */
  function renderPlacements(root) {
    let filterMode = "All"; // All | Eligible | Applied
    let query = "";

    function openPostDriveModal() {
      ui.openModal({
        eyebrow: "Career / Placements Info",
        title: "Add Placement Drive (Demo)",
        body: `
          <form class="form-grid">
            <div class="field">
              <label for="pl-co">Company</label>
              <input class="input" id="pl-co" placeholder="e.g., Stripe, Qualcomm" required />
            </div>
            <div class="field">
              <label for="pl-ctc">Package / CTC</label>
              <input class="input" id="pl-ctc" placeholder="e.g., ₹24 LPA" />
            </div>
            <div class="field span-2">
              <label for="pl-role">Role</label>
              <input class="input" id="pl-role" placeholder="e.g., SDE I / Hardware Engineer" required />
            </div>
            <div class="field">
              <label for="pl-cg">Min CGPA</label>
              <input class="input mono" type="number" step="0.1" min="0" max="10" id="pl-cg" value="7.0" />
            </div>
            <div class="field">
              <label for="pl-dl">Deadline</label>
              <input class="input" type="date" id="pl-dl" value="${plan.addDays(plan.todayIso(), 30)}" />
            </div>
            <div class="field">
              <label for="pl-br">Branches</label>
              <select class="select" id="pl-br">
                <option value="CSE,ECE">CSE & ECE</option>
                <option value="CSE">CSE Only</option>
                <option value="ECE">ECE Only</option>
              </select>
            </div>
            <div class="field">
              <label for="pl-loc">Location</label>
              <input class="input" id="pl-loc" placeholder="Bengaluru / Hyderabad" />
            </div>
            <div class="field span-2">
              <label for="pl-desc">Notes</label>
              <textarea class="textarea" id="pl-desc" placeholder="Selection process, OA dates, bonds…"></textarea>
            </div>
          </form>
        `,
        footer: `
          <button type="button" class="btn" id="pl-cancel">Cancel</button>
          <button type="button" class="btn btn-primary" id="pl-submit">Post Drive</button>
        `
      });

      document.getElementById("pl-cancel").onclick = ui.closeModal;
      document.getElementById("pl-submit").onclick = () => {
        const company = document.getElementById("pl-co").value.trim();
        const role = document.getElementById("pl-role").value.trim();
        if (!company || !role) {
          ui.toast("Enter company and role.");
          return;
        }
        const ok = store.addPlacement({
          company,
          role,
          ctc: document.getElementById("pl-ctc").value.trim() || "TBD",
          minCgpa: Number(document.getElementById("pl-cg").value) || 0,
          deadline: document.getElementById("pl-dl").value || plan.addDays(plan.todayIso(), 28),
          branches: document.getElementById("pl-br").value.split(","),
          location: document.getElementById("pl-loc").value.trim() || "India",
          batch: "2027 Passing Out",
          mode: "On-Campus",
          desc: document.getElementById("pl-desc").value.trim() || "Posted locally for demo preview."
        });
        if (!ok) return;
        ui.closeModal();
        ui.toast("Placement drive added.");
        draw();
      };
    }

    function draw() {
      const state = store.get();
      const myCgpa = store.currentCgpa();
      const myBranch = state.plan.branch;
      const drives = store.allPlacements().map((d) => ({
        ...d,
        reasons: whyNotEligible(d),
        applied: state.appliedPlacements.includes(d.id)
      })).map((d) => ({ ...d, eligible: !d.reasons.length }));

      const q = query.trim().toLowerCase();
      const filtered = drives.filter((d) => {
        if (filterMode === "Eligible" && !d.eligible) return false;
        if (filterMode === "Applied" && !d.applied) return false;
        if (q && !`${d.company} ${d.role} ${d.location} ${d.desc}`.toLowerCase().includes(q)) return false;
        return true;
      });

      root.innerHTML = `
        <header class="page-head">
          <div class="page-head-left">
            <span class="mono-label">Career / Placements Info</span>
            <h1 class="page-title">Placements Board</h1>
            <p class="page-desc">Auto-checked against your profile: <strong>${myBranch}</strong> · <strong>${myCgpa.toFixed(2)} CGPA</strong> · <strong>${store.gradYear()} batch</strong>. Change your semester in <a class="inline-link" href="#/profile">your profile</a> to see other results.</p>
          </div>
          <div class="page-actions">
            <button type="button" class="btn btn-primary" id="pl-add-btn">+ Post Drive</button>
          </div>
        </header>

        <div class="toolbar">
          <div class="toolbar-search">
            <input type="search" class="input" id="pl-search" placeholder="Search company, role, location…" value="${ui.esc(query)}" />
          </div>
          <div class="chip-row">
            <button type="button" class="chip ${filterMode === "All" ? "is-active" : ""}" data-pl-f="All">All (${drives.length})</button>
            <button type="button" class="chip ${filterMode === "Eligible" ? "is-active" : ""}" data-pl-f="Eligible">Eligible (${drives.filter((d) => d.eligible).length})</button>
            <button type="button" class="chip ${filterMode === "Applied" ? "is-active" : ""}" data-pl-f="Applied">Applied (${drives.filter((d) => d.applied).length})</button>
          </div>
        </div>

        <div class="sp-card-grid-2">
          ${
            filtered.length
              ? filtered
                  .map(
                    (d) => `
                    <article class="sp-item-card">
                      <div class="sp-item-top">
                        <div style="display:flex;gap:6px;flex-wrap:wrap;">
                          <span class="sp-pill ${d.eligible ? "sp-pill-green" : "sp-pill-red"}">${d.eligible ? "Eligible" : "Not Eligible"}</span>
                          <span class="sp-pill sp-pill-blue">${ui.esc(d.mode)}</span>
                        </div>
                        <span class="mono" style="font-weight:700;font-size:0.95rem;">${ui.esc(d.ctc)}</span>
                      </div>
                      <div>
                        <div class="text-xs muted" style="font-weight:600;">${ui.esc(d.company)}</div>
                        <h2 class="sp-item-title" style="margin-top:2px;">${ui.esc(d.role)}</h2>
                      </div>
                      <p class="sp-item-desc">${ui.esc(d.desc)}</p>
                      ${d.reasons.length ? `<p class="text-xs" style="color:var(--danger);">${ui.esc(d.reasons.join(" · "))}</p>` : ""}
                      <div class="sp-item-meta">
                        <span>Branches: <strong>${ui.esc(d.branches.join(", "))}</strong></span>
                        <span>Min CGPA: <strong>${Number(d.minCgpa).toFixed(1)}</strong></span>
                        <span>Deadline: <strong>${ui.esc(ui.formatDateShort(d.deadline))}</strong></span>
                      </div>
                      <div class="sp-item-foot">
                        <span class="text-xs muted">📍 ${ui.esc(d.location)}</span>
                        <button type="button" class="btn btn-xs ${d.applied ? "is-active" : "btn-primary"}" data-pl-apply="${ui.esc(d.id)}">
                          ${d.applied ? "Applied ✓" : "Mark Applied"}
                        </button>
                      </div>
                    </article>
                  `
                  )
                  .join("")
              : `<div class="empty-state" style="grid-column:1/-1;"><strong>No drives match this filter.</strong></div>`
          }
        </div>
      `;

      const s = root.querySelector("#pl-search");
      s.addEventListener("input", (e) => {
        query = e.target.value;
        const pos = e.target.selectionStart;
        draw();
        const next = root.querySelector("#pl-search");
        if (next) {
          next.focus();
          next.setSelectionRange(pos, pos);
        }
      });

      root.querySelector("#pl-add-btn").onclick = openPostDriveModal;
      root.querySelectorAll("[data-pl-f]").forEach((b) => {
        b.onclick = () => {
          filterMode = b.getAttribute("data-pl-f");
          draw();
        };
      });
      root.querySelectorAll("[data-pl-apply]").forEach((b) => {
        b.onclick = () => {
          const applied = store.toggleAppliedPlacement(b.getAttribute("data-pl-apply"));
          ui.toast(applied ? "Added to Applied tracker." : "Removed from Applied.");
          draw();
        };
      });
    }

    draw();
  }

  /* ---------------------------------------------------------
     INTERNSHIP INFO
     --------------------------------------------------------- */
  function renderInternships(root) {
    const TYPES = ["All", "On-Campus", "Off-Campus", "Research / IITs", "Remote", "Saved"];
    let activeType = "All";
    let query = "";

    function openAddInternModal() {
      ui.openModal({
        eyebrow: "Career / Internship Info",
        title: "Share an Internship Opportunity",
        body: `
          <form class="form-grid">
            <div class="field">
              <label for="in-org">Organization / Institute</label>
              <input class="input" id="in-org" placeholder="e.g., IIT Delhi, Atlassian" required />
            </div>
            <div class="field">
              <label for="in-type">Type</label>
              <select class="select" id="in-type">
                <option>Off-Campus</option>
                <option>On-Campus</option>
                <option>Research / IITs</option>
                <option>Remote</option>
              </select>
            </div>
            <div class="field span-2">
              <label for="in-role">Role Title</label>
              <input class="input" id="in-role" placeholder="e.g., Summer ML Research Intern" required />
            </div>
            <div class="field">
              <label for="in-stipend">Stipend</label>
              <input class="input" id="in-stipend" placeholder="e.g., ₹25,000 / mo" />
            </div>
            <div class="field">
              <label for="in-dl">Deadline</label>
              <input class="input" type="date" id="in-dl" value="${plan.addDays(plan.todayIso(), 30)}" />
            </div>
            <div class="field">
              <label for="in-dur">Duration</label>
              <input class="input" id="in-dur" placeholder="8 Weeks · Summer" />
            </div>
            <div class="field">
              <label for="in-elig">Eligibility</label>
              <input class="input" id="in-elig" placeholder="1st & 2nd Yr UG" />
            </div>
            <div class="field span-2">
              <label for="in-desc">Details</label>
              <textarea class="textarea" id="in-desc" placeholder="Requirements, link notes, tips…"></textarea>
            </div>
          </form>
        `,
        footer: `
          <button type="button" class="btn" id="in-cancel">Cancel</button>
          <button type="button" class="btn btn-primary" id="in-submit">Share Role</button>
        `
      });

      document.getElementById("in-cancel").onclick = ui.closeModal;
      document.getElementById("in-submit").onclick = () => {
        const org = document.getElementById("in-org").value.trim();
        const role = document.getElementById("in-role").value.trim();
        if (!org || !role) {
          ui.toast("Enter organization and role.");
          return;
        }
        const ok = store.addInternship({
          org,
          role,
          type: document.getElementById("in-type").value,
          stipend: document.getElementById("in-stipend").value.trim() || "Unpaid / Cert",
          deadline: document.getElementById("in-dl").value || plan.addDays(plan.todayIso(), 30),
          duration: document.getElementById("in-dur").value.trim() || "Summer",
          eligibility: document.getElementById("in-elig").value.trim() || "All UG",
          location: "India / Remote",
          desc: document.getElementById("in-desc").value.trim() || "Shared via OneIIITG Internship Board."
        });
        if (!ok) return;
        ui.closeModal();
        ui.toast("Internship added locally.");
        draw();
      };
    }

    function draw() {
      const state = store.get();
      const all = store.allInternships();
      const q = query.trim().toLowerCase();
      const filtered = all.filter((i) => {
        if (activeType === "Saved" && !state.savedInternships.includes(i.id)) return false;
        if (!["All", "Saved"].includes(activeType) && i.type !== activeType) return false;
        if (q && !`${i.org} ${i.role} ${i.eligibility} ${i.desc}`.toLowerCase().includes(q)) return false;
        return true;
      });

      root.innerHTML = `
        <header class="page-head">
          <div class="page-head-left">
            <span class="mono-label">Career / Internship Info</span>
            <h1 class="page-title">Internships & Research Fellowships</h1>
            <p class="page-desc">Summer/winter internships, IIT research fellowships (like IITG SRIP & IITB FOSSEE), and beginner-friendly roles—organized in one place.</p>
          </div>
          <div class="page-actions">
            <button type="button" class="btn btn-primary" id="in-add-btn">+ Share Internship</button>
          </div>
        </header>

        <div class="toolbar">
          <div class="toolbar-search">
            <input type="search" class="input" id="in-search" placeholder="Search Google STEP, IITG, remote, 1st year…" value="${ui.esc(query)}" />
          </div>
          <div class="chip-row">
            ${TYPES.map((t) => {
              const count =
                t === "All"
                  ? all.length
                  : t === "Saved"
                  ? state.savedInternships.length
                  : all.filter((i) => i.type === t).length;
              return `<button type="button" class="chip ${activeType === t ? "is-active" : ""}" data-in-t="${ui.esc(t)}">${ui.esc(t)} <span class="chip-count">${count}</span></button>`;
            }).join("")}
          </div>
        </div>

        <div class="sp-card-grid-2">
          ${
            filtered.length
              ? filtered
                  .map((i) => {
                    const saved = state.savedInternships.includes(i.id);
                    const pillCls =
                      i.type === "Research / IITs"
                        ? "sp-pill-purple"
                        : i.type === "On-Campus"
                        ? "sp-pill-green"
                        : i.type === "Remote"
                        ? "sp-pill-amber"
                        : "sp-pill-blue";
                    return `
                      <article class="sp-item-card">
                        <div class="sp-item-top">
                          <span class="sp-pill ${pillCls}">${ui.esc(i.type)}</span>
                          <span class="mono text-xs muted">Apply by ${ui.esc(ui.formatDateShort(i.deadline))}</span>
                        </div>
                        <div>
                          <div class="text-xs muted" style="font-weight:600;">${ui.esc(i.org)}</div>
                          <h2 class="sp-item-title" style="margin-top:2px;">${ui.esc(i.role)}</h2>
                        </div>
                        <p class="sp-item-desc">${ui.esc(i.desc)}</p>
                        <div class="sp-item-meta">
                          <span>Stipend: <strong>${ui.esc(i.stipend)}</strong></span>
                          <span>${ui.esc(i.duration)}</span>
                          <span>${ui.esc(i.eligibility)}</span>
                        </div>
                        <div class="sp-item-foot">
                          <span class="text-xs muted">📍 ${ui.esc(i.location)}</span>
                          <button type="button" class="btn btn-xs ${saved ? "is-active" : ""}" data-in-save="${ui.esc(i.id)}">
                            ${saved ? "★ Saved" : "☆ Save"}
                          </button>
                        </div>
                      </article>
                    `;
                  })
                  .join("")
              : `<div class="empty-state" style="grid-column:1/-1;"><strong>No internships match your filter.</strong></div>`
          }
        </div>
      `;

      const s = root.querySelector("#in-search");
      s.addEventListener("input", (e) => {
        query = e.target.value;
        const pos = e.target.selectionStart;
        draw();
        const next = root.querySelector("#in-search");
        if (next) {
          next.focus();
          next.setSelectionRange(pos, pos);
        }
      });

      root.querySelector("#in-add-btn").onclick = openAddInternModal;
      root.querySelectorAll("[data-in-t]").forEach((b) => {
        b.onclick = () => {
          activeType = b.getAttribute("data-in-t");
          draw();
        };
      });
      root.querySelectorAll("[data-in-save]").forEach((b) => {
        b.onclick = () => {
          const saved = store.toggleSavedInternship(b.getAttribute("data-in-save"));
          ui.toast(saved ? "Internship saved." : "Removed from saved.");
          draw();
        };
      });
    }

    draw();
  }

  /* ---------------------------------------------------------
     IIT / IIM / NIT EXTERNAL EVENTS INVITING IIITG
     --------------------------------------------------------- */
  function renderExternalEvents(root) {
    const CATS = ["All", "Hackathon", "Case Comp", "Tech Fest", "Workshop", "Saved"];
    let activeCat = "All";
    let query = "";

    function openSubmitInviteModal() {
      let pickedImage = "";
      ui.openModal({
        eyebrow: "Events / External Invites",
        title: "Submit an Inter-College Event Invite",
        body: `
          <form class="form-grid">
            ${ui.imagePickerHtml("ex-img")}
            <div class="field">
              <label for="ex-host">Host Institute</label>
              <input class="input" id="ex-host" placeholder="e.g., IIT Madras, IIM Bangalore" required />
            </div>
            <div class="field">
              <label for="ex-cat">Category</label>
              <select class="select" id="ex-cat">
                <option>Hackathon</option>
                <option>Case Comp</option>
                <option>Tech Fest</option>
                <option>Workshop</option>
              </select>
            </div>
            <div class="field span-2">
              <label for="ex-name">Event Name</label>
              <input class="input" id="ex-name" placeholder="e.g., Shaastra Coding Open" required />
            </div>
            <div class="field">
              <label for="ex-prize">Prize Pool</label>
              <input class="input" id="ex-prize" placeholder="e.g., ₹2,00,000" />
            </div>
            <div class="field">
              <label for="ex-mode">Mode</label>
              <select class="select" id="ex-mode">
                <option>Online</option>
                <option>In-Person</option>
                <option>Hybrid</option>
              </select>
            </div>
            <div class="field">
              <label for="ex-team">Team Size</label>
              <input class="input" id="ex-team" placeholder="2–4 Members" />
            </div>
            <div class="field">
              <label for="ex-dl">Reg. Deadline</label>
              <input class="input" type="date" id="ex-dl" value="${plan.addDays(plan.todayIso(), 30)}" />
            </div>
            <div class="field span-2">
              <label for="ex-desc">Details</label>
              <textarea class="textarea" id="ex-desc" placeholder="Tracks, perks, travel grants, Unstop/Devfolio notes…"></textarea>
            </div>
          </form>
        `,
        footer: `
          <button type="button" class="btn" id="ex-cancel">Cancel</button>
          <button type="button" class="btn btn-primary" id="ex-submit">Publish Invite</button>
        `
      });

      ui.bindImagePicker("ex-img", (src) => {
        pickedImage = src;
      });
      document.getElementById("ex-cancel").onclick = ui.closeModal;
      document.getElementById("ex-submit").onclick = () => {
        const host = document.getElementById("ex-host").value.trim();
        const eventName = document.getElementById("ex-name").value.trim();
        if (!host || !eventName) {
          ui.toast("Enter host institute and event name.");
          return;
        }
        const ok = store.addExternalEvent({
          host,
          eventName,
          category: document.getElementById("ex-cat").value,
          prize: document.getElementById("ex-prize").value.trim() || "Certificates",
          mode: document.getElementById("ex-mode").value,
          teamSize: document.getElementById("ex-team").value.trim() || "Open",
          deadline: document.getElementById("ex-dl").value || plan.addDays(plan.todayIso(), 30),
          date: document.getElementById("ex-dl").value || plan.addDays(plan.todayIso(), 30),
          eligibility: "Open to IIITG students",
          image: pickedImage,
          desc: document.getElementById("ex-desc").value.trim() || "External invite submitted via OneIIITG."
        });
        if (!ok) return;
        ui.closeModal();
        ui.toast("External event invite published.");
        draw();
      };
    }

    function draw() {
      const state = store.get();
      const all = store.allExternalEvents();
      const q = query.trim().toLowerCase();
      const filtered = all.filter((ev) => {
        if (activeCat === "Saved" && !state.savedExternal.includes(ev.id)) return false;
        if (!["All", "Saved"].includes(activeCat) && ev.category !== activeCat) return false;
        if (q && !`${ev.host} ${ev.eventName} ${ev.category} ${ev.desc}`.toLowerCase().includes(q)) return false;
        return true;
      });

      root.innerHTML = `
        <header class="page-head">
          <div class="page-head-left">
            <span class="mono-label">Events & Clubs / Inter-College Invites</span>
            <h1 class="page-title">IIT, IIM & External Events</h1>
            <p class="page-desc">Hackathons, case competitions, tech fests, and sprints hosted by IITs, IIMs, and NITs inviting IIIT Guwahati teams.</p>
          </div>
          <div class="page-actions">
            <button type="button" class="btn btn-primary" id="ex-add-btn">+ Submit Invite</button>
          </div>
        </header>

        <div class="toolbar">
          <div class="toolbar-search">
            <input type="search" class="input" id="ex-search" placeholder="Search IIT Guwahati, IIM Shillong, hackathon…" value="${ui.esc(query)}" />
          </div>
          <div class="chip-row">
            ${CATS.map((c) => {
              const count =
                c === "All"
                  ? all.length
                  : c === "Saved"
                  ? state.savedExternal.length
                  : all.filter((ev) => ev.category === c).length;
              return `<button type="button" class="chip ${activeCat === c ? "is-active" : ""}" data-ex-c="${ui.esc(c)}">${ui.esc(c)} <span class="chip-count">${count}</span></button>`;
            }).join("")}
          </div>
        </div>

        <div class="sp-card-grid">
          ${
            filtered.length
              ? filtered
                  .map((ev) => {
                    const saved = state.savedExternal.includes(ev.id);
                    return `
                      <article class="sp-item-card">
                        ${ui.mediaCardHtml({ image: ev.image, category: ev.category, title: ev.eventName, tag: ev.host + " · " + ev.category })}
                        <div class="sp-item-top">
                          <span class="sp-pill sp-pill-purple">${ui.esc(ev.host)}</span>
                          <span class="sp-pill">${ui.esc(ev.mode)}</span>
                        </div>
                        <h2 class="sp-item-title">${ui.esc(ev.eventName)}</h2>
                        <p class="sp-item-desc">${ui.esc(ev.desc)}</p>
                        <div class="sp-item-meta">
                          <span>🏆 <strong>${ui.esc(ev.prize)}</strong></span>
                          <span>Team: ${ui.esc(ev.teamSize)}</span>
                          <span>Reg by <strong>${ui.esc(ui.formatDateShort(ev.deadline))}</strong></span>
                        </div>
                        <div class="sp-item-foot">
                          <span class="sp-pill sp-pill-blue">${ui.esc(ev.category)}</span>
                          <button type="button" class="btn btn-xs ${saved ? "is-active" : ""}" data-ex-save="${ui.esc(ev.id)}">
                            ${saved ? "★ Interested" : "☆ Bookmark"}
                          </button>
                        </div>
                      </article>
                    `;
                  })
                  .join("")
              : `<div class="empty-state" style="grid-column:1/-1;"><strong>No external invites match.</strong></div>`
          }
        </div>
      `;

      const s = root.querySelector("#ex-search");
      s.addEventListener("input", (e) => {
        query = e.target.value;
        const pos = e.target.selectionStart;
        draw();
        const next = root.querySelector("#ex-search");
        if (next) {
          next.focus();
          next.setSelectionRange(pos, pos);
        }
      });

      root.querySelector("#ex-add-btn").onclick = openSubmitInviteModal;
      root.querySelectorAll("[data-ex-c]").forEach((b) => {
        b.onclick = () => {
          activeCat = b.getAttribute("data-ex-c");
          draw();
        };
      });
      root.querySelectorAll("[data-ex-save]").forEach((b) => {
        b.onclick = () => {
          const saved = store.toggleSavedExternal(b.getAttribute("data-ex-save"));
          ui.toast(saved ? "Saved to Interested events." : "Removed bookmark.");
          draw();
        };
      });
      ui.bindMediaZoom(root);
    }

    draw();
  }

  window.OneIIITG.views.placements = renderPlacements;
  window.OneIIITG.views.internships = renderInternships;
  window.OneIIITG.views.external = renderExternalEvents;
})();
