/* =========================================================
   OneIIITG — Academics: timetable, attendance, CGPA, courses
   Also exports the class list used on the Home page.
   ========================================================= */

window.OneIIITG = window.OneIIITG || {};
window.OneIIITG.views = window.OneIIITG.views || {};

(function () {
  const D = window.OneIIITG.DATA;
  const store = window.OneIIITG.store;
  const ui = window.OneIIITG.ui;
  const plan = window.OneIIITG.plan;
  const esc = ui.esc;

  const KIND = { lec: "Lecture", lab: "Lab", tut: "Tutorial" };
  const pctText = (a) => `${(Math.floor(plan.pct(a) * 10) / 10).toFixed(1)}%`;
  const pctClass = (a) => (plan.pct(a) >= 75 ? "is-ok" : "is-danger");

  /* ---------- One day's classes with Present / Absent / Off ---------- */
  function classListHtml(date) {
    const list = plan.classesFor(store.get().plan, plan.dayName(date));
    if (!list.length) return `<div class="sp-card-body text-sm muted">No classes on this day.</div>`;
    const canMark = date <= plan.todayIso();
    return list
      .map((c) => {
        const status = store.classStatus(date, c.start, c.code);
        const mark = (key, label) =>
          `<button type="button" class="mark mark-${key} ${status === key ? "is-on" : ""}" aria-pressed="${status === key}" data-mark="${key}" data-slot="${date}|${c.start}|${c.code}">${label}</button>`;
        return `
          <div class="class-row kind-${c.kind}">
            <div class="class-time">${plan.fmtTime(c.start)}<span>${plan.fmtTime(c.end)}</span></div>
            <button type="button" class="class-info" data-course="${c.code}">
              <strong>${esc(c.name)}</strong>
              <span>${c.code} · ${KIND[c.kind]} · ${esc(c.room)} · ${pctText(store.attendanceOf(c.code))}</span>
            </button>
            ${canMark ? `<div class="mark-group" role="group" aria-label="Attendance for ${c.code}">${mark("present", "Present")}${mark("absent", "Absent")}${mark("off", "Off")}</div>` : ""}
          </div>`;
      })
      .join("");
  }

  function bindClassList(root, redraw) {
    root.querySelectorAll("[data-mark]").forEach((b) => {
      b.onclick = () => {
        const [date, start, code] = b.getAttribute("data-slot").split("|");
        const res = store.markClass(date, start, code, b.getAttribute("data-mark"));
        ui.toast(res ? `${code}: ${res === "off" ? "class off, not counted" : "marked " + res} · now ${pctText(store.attendanceOf(code))}` : `${code}: mark removed`);
        ui.keepFocus(root, redraw);
      };
    });
    root.querySelectorAll("[data-course]").forEach((b) => (b.onclick = () => openCourse(b.getAttribute("data-course"))));
  }

  function openCourse(code) {
    const c = plan.findCourse(code);
    const a = store.attendanceOf(code);
    const sel = store.get().plan;
    const slots = D.timetable.days.flatMap((d) => plan.classesFor(sel, d).filter((x) => x.code === code).map((x) => `${d} ${plan.fmtTime(x.start)}`));
    const files = store.allLibrary().filter((x) => x.code === code).length;
    ui.openModal({
      eyebrow: `${code} · ${c.credits} credits · ${c.type}`,
      title: c.name,
      body: `
        <div class="kv-list">
          <div class="kv-row"><span class="kv-key">Instructor</span><span class="kv-val">${esc(c.instructor)}</span></div>
          <div class="kv-row"><span class="kv-key">Room</span><span class="kv-val">${esc(c.room)}</span></div>
          <div class="kv-row"><span class="kv-key">Classes</span><span class="kv-val">${slots.join(", ")}</span></div>
          <div class="kv-row"><span class="kv-key">Attendance</span><span class="kv-val">${a.attended} of ${a.total} (${pctText(a)}) · ${esc(ui.calcAttendanceAdvice(a.attended, a.total).msg)}</span></div>
          <div class="kv-row"><span class="kv-key">Topics</span><span class="kv-val">${esc(c.topics.join(", "))}</span></div>
        </div>`,
      footer: `<a class="btn" href="#/exams?code=${code}">Exams and marks</a><a class="btn btn-primary" href="#/library?code=${code}">Papers and notes (${files})</a>`
    });
  }

  /* ---------- Tabs ---------- */
  function planPicker(sel) {
    const opt = (v, label, on) => `<option value="${v}" ${on ? "selected" : ""}>${label}</option>`;
    return `
      <div class="plan-picker">
        <label>Branch <select class="select" id="pp-branch">${Object.keys(D.branches).map((b) => opt(b, b, b === sel.branch)).join("")}</select></label>
        <label>Semester <select class="select" id="pp-sem">${Object.keys(D.semesters).map((s) => opt(s, D.semesters[s], Number(s) === sel.semester)).join("")}</select></label>
        <label>Section <select class="select" id="pp-section">${[1, 2, 3, 4].map((n) => opt(n, `S${sel.semester / 2}${n}`, n === sel.section)).join("")}</select></label>
        <label>Lab group <select class="select" id="pp-group">${[1, 2, 3, 4, 5].map((n) => opt(n, `G${sel.semester / 2}${n}`, n === sel.group)).join("")}</select></label>
      </div>`;
  }

  function weekGrid(sel, today) {
    const todayName = plan.dayName(today);
    const live = plan.liveClass(sel);
    return `
      <div class="tt-scroll">
        <table class="tt-grid">
          <thead><tr><th class="tt-slot-time">Time</th>${D.timetable.days.map((d) => `<th class="${d === todayName ? "is-today" : ""}">${d}${d === todayName ? " · Today" : ""}</th>`).join("")}</tr></thead>
          <tbody>
            ${D.timetable.slots
              .map(
                ([start, end]) => `<tr><td class="tt-slot-time">${plan.fmtTime(start)}<br />${plan.fmtTime(end)}</td>${D.timetable.days
                  .map((d) => {
                    const c = plan.classesFor(sel, d).find((x) => x.start === start);
                    if (!c) return `<td><span class="tt-empty">Free</span></td>`;
                    const now = d === todayName && live.current && live.current.start === start;
                    return `<td><button type="button" class="tt-card type-${c.kind} ${now ? "is-now" : ""}" data-course="${c.code}">
                      <span class="tt-card-code">${c.code}${now ? " · Now" : ""}</span>
                      <span class="tt-card-name">${esc(c.name)}</span>
                      <span class="tt-card-room">${esc(c.room)} · ${KIND[c.kind]}</span>
                    </button></td>`;
                  })
                  .join("")}</tr>`
              )
              .join("")}
          </tbody>
        </table>
      </div>`;
  }

  function attendanceTab(sel, away) {
    const rows = store.courses();
    const impact = away.length ? plan.missDays(sel, away, (c) => store.attendanceOf(c)).filter((x) => x.missed) : [];
    const danger = impact.filter((x) => x.after < 75);
    return `
      <section class="sp-card" style="margin-bottom:16px;">
        <div class="sp-card-head"><h2 class="sp-card-title">Planning to miss some days?</h2></div>
        <div class="sp-card-body">
          <div class="chip-row" role="group" aria-label="Days you will miss">
            ${D.timetable.days.map((d) => `<button type="button" class="chip ${away.includes(d) ? "is-active" : ""}" aria-pressed="${away.includes(d)}" data-away="${d}">${d}</button>`).join("")}
          </div>
          ${
            !away.length
              ? `<p class="text-sm muted" style="margin-top:10px;">Pick the days you'll be away to see what happens to each course.</p>`
              : `<p class="text-sm" style="margin:12px 0 8px;font-weight:600;color:var(${danger.length ? "--danger" : "--ok"});">${
                  danger.length ? `${danger.length} course${danger.length > 1 ? "s" : ""} would be below 75%.` : "Every course stays at 75% or above."
                }</p>
                <div class="impact-list">${impact
                  .map((x) => `<div><span>${x.course.code} ${esc(x.course.name)}</span><span class="mono">${x.before.toFixed(1)}% → <strong style="color:var(${x.after < 75 ? "--danger" : "--ok"});">${x.after.toFixed(1)}%</strong></span></div>`)
                  .join("")}</div>`
          }
        </div>
      </section>
      <div class="grid-3">
        ${rows
          .map((c) => {
            const a = store.attendanceOf(c.code);
            const info = ui.calcAttendanceAdvice(a.attended, a.total);
            return `
              <article class="att-item">
                <div class="att-head">
                  <div><div class="mono text-xs" style="color:var(--accent);font-weight:600;">${c.code}</div><div style="font-weight:600;margin-top:2px;">${esc(c.name)}</div></div>
                  <div class="att-pct ${pctClass(a)}">${pctText(a)}</div>
                </div>
                <div class="progress att-bar"><div class="progress-fill ${info.ok ? "" : "is-danger"}" style="width:${Math.min(100, info.pct)}%;"></div></div>
                <div class="text-xs"><span class="mono">${a.attended} of ${a.total}</span> · <strong style="color:var(${info.ok ? "--ok" : "--danger"});">${esc(info.msg)}</strong></div>
                <div class="att-controls">
                  <div style="display:flex;gap:6px;">
                    <button type="button" class="btn btn-sm" data-att="1" data-code="${c.code}">+ Present</button>
                    <button type="button" class="btn btn-sm btn-danger" data-att="0" data-code="${c.code}">+ Absent</button>
                  </div>
                  <button type="button" class="btn btn-sm btn-ghost" data-att-reset="${c.code}">Reset</button>
                </div>
              </article>`;
          })
          .join("")}
      </div>`;
  }

  function cgpaTab(target) {
    const state = store.get();
    const { credits, sgpa } = plan.computeSgpa(state.grades);
    const priorCr = Number(state.profile.priorCredits) || 0;
    const priorCg = Number(state.profile.priorCgpa) || 0;
    const need = plan.sgpaNeeded(target, credits, priorCr, priorCg);
    let verdict = "Add a course to see this.";
    if (need !== null) {
      if (need > 10) verdict = `Not possible this semester. It would take an SGPA of ${need.toFixed(2)}.`;
      else if (need <= 0) verdict = "You'll be above this whatever you score.";
      else verdict = `You need an SGPA of ${need.toFixed(2)}. ${sgpa >= need ? "Your current grades get you there." : `That's ${(need - sgpa).toFixed(2)} more than your current estimate.`}`;
    }
    return `
      <div class="grid-aside">
        <div class="table-wrap">
          <table class="data-table">
            <thead><tr><th>Course</th><th style="width:84px;">Credits</th><th style="width:120px;">Grade</th><th style="width:64px;">Points</th><th style="width:44px;"></th></tr></thead>
            <tbody>
              ${state.grades
                .map(
                  (g, i) => `<tr>
                    <td><input type="text" class="input" data-grade-name="${i}" value="${esc(g.name)}" aria-label="Course name" /></td>
                    <td><input class="input mono" type="number" min="1" max="10" data-grade-cr="${i}" value="${esc(g.credits)}" aria-label="Credits" /></td>
                    <td><select class="select mono" data-grade-sel="${i}" aria-label="Grade">${Object.keys(D.gradePoints).map((x) => `<option value="${x}" ${g.grade === x ? "selected" : ""}>${x} (${D.gradePoints[x]})</option>`).join("")}</select></td>
                    <td class="mono" style="font-weight:600;">${(Number(g.credits) || 0) * (D.gradePoints[g.grade] ?? 0)}</td>
                    <td><button type="button" class="btn btn-sm btn-ghost" data-grade-del="${i}" aria-label="Remove ${esc(g.name)}">✕</button></td>
                  </tr>`
                )
                .join("")}
            </tbody>
          </table>
          <div style="padding:12px;"><button type="button" class="btn btn-sm" id="add-grade-row">+ Add course</button></div>
        </div>
        <aside class="panel panel-pad" style="display:flex;flex-direction:column;gap:16px;">
          <div class="score-pair">
            <div><span class="text-xs muted">SGPA this semester</span><div class="metric-value">${sgpa.toFixed(2)}</div></div>
            <div><span class="text-xs muted">CGPA after it</span><div class="metric-value" style="color:var(--accent);">${store.currentCgpa().toFixed(2)}</div></div>
          </div>
          <div class="field">
            <label for="cg-target">My target CGPA: ${target.toFixed(1)}</label>
            <input type="range" id="cg-target" min="5" max="10" step="0.1" value="${target}" />
            <p class="text-sm" id="cg-verdict">${verdict}</p>
          </div>
          <div class="form-grid">
            <div class="field"><label for="cg-prior-cr">Past credits</label><input class="input mono" id="cg-prior-cr" type="number" min="0" max="200" value="${priorCr}" /></div>
            <div class="field"><label for="cg-prior-val">Past CGPA</label><input class="input mono" id="cg-prior-val" type="number" min="0" max="10" step="0.01" value="${priorCg}" /></div>
          </div>
        </aside>
      </div>`;
  }

  function coursesTab() {
    const lib = store.allLibrary();
    return `<div class="sp-card-grid">${store
      .courses()
      .map(
        (c) => `
        <article class="sp-item-card">
          <div class="sp-item-top"><span class="sp-pill sp-pill-blue">${c.code}</span><span class="text-xs muted">${c.credits} credits · ${c.type}</span></div>
          <h2 class="sp-item-title">${esc(c.name)}</h2>
          <p class="sp-item-desc">${esc(c.topics.join(", "))}</p>
          <div class="sp-item-meta"><span>${esc(c.instructor)}</span><span>${esc(c.room)}</span></div>
          <div class="sp-item-foot">
            <button type="button" class="btn btn-sm" data-course="${c.code}">Details</button>
            <a class="btn btn-sm btn-primary" href="#/library?code=${c.code}">${lib.filter((x) => x.code === c.code).length} papers and notes</a>
          </div>
        </article>`
      )
      .join("")}</div>`;
  }

  const TABS = { timetable: "Timetable", attendance: "Attendance", cgpa: "CGPA planner", courses: "My courses" };

  function renderAcademics(root, params) {
    let tab = TABS[params.get("tab")] ? params.get("tab") : "timetable";
    let view = "day";
    let away = [];
    let target = Math.min(10, Math.ceil(store.currentCgpa() * 10) / 10);
    const today = plan.todayIso();
    const monday = plan.addDays(today, -((plan.parseIso(today).getDay() + 6) % 7));
    const isWeekend = !D.timetable.days.includes(plan.dayName(today));
    let date = isWeekend ? plan.addDays(monday, 7) : today;
    const weekStart = isWeekend ? date : monday;

    function timetableTab(sel) {
      const live = plan.liveClass(sel);
      const banner = live.current
        ? `<strong>Now:</strong> ${esc(live.current.name)} in ${esc(live.current.room)} until ${plan.fmtTime(live.current.end)}`
        : live.next
        ? `<strong>Next:</strong> ${esc(live.next.name)} in ${esc(live.next.room)}, ${plan.relDay(live.next.date).toLowerCase()} at ${plan.fmtTime(live.next.start)}`
        : "No classes this week.";
      return `
        <div class="tt-toolbar">
          ${planPicker(sel)}
          <div class="chip-row">
            <button type="button" class="chip ${view === "day" ? "is-active" : ""}" aria-pressed="${view === "day"}" data-view="day">Day</button>
            <button type="button" class="chip ${view === "week" ? "is-active" : ""}" aria-pressed="${view === "week"}" data-view="week">Week</button>
            <button type="button" class="btn btn-sm" id="tt-ics">Add to my calendar</button>
          </div>
        </div>
        <p class="live-banner">${banner}</p>
        ${
          view === "week"
            ? weekGrid(sel, today)
            : `<div class="day-tabs" role="group" aria-label="Choose a day">${D.timetable.days
                .map((d, i) => {
                  const iso = plan.addDays(weekStart, i);
                  return `<button type="button" class="day-tab ${iso === date ? "is-active" : ""}" aria-pressed="${iso === date}" data-date-tab="${iso}"><span>${iso === today ? "Today" : d}</span><strong>${plan.parseIso(iso).getDate()}</strong></button>`;
                })
                .join("")}</div>
              <section class="sp-card">${classListHtml(date)}</section>
              <p class="text-xs muted" style="margin-top:8px;">Marking a class updates your attendance. Tap the same button again to undo.</p>`
        }`;
    }

    function draw() {
      const sel = store.get().plan;
      const body = { timetable: () => timetableTab(sel), attendance: () => attendanceTab(sel, away), cgpa: () => cgpaTab(target), courses: coursesTab }[tab]();
      root.innerHTML = `
        <header class="page-head">
          <div class="page-head-left"><h1 class="page-title">Academics</h1><p class="page-desc">${esc(store.get().profile.branch)} · Semester ${D.semesters[sel.semester]} · Section S${sel.semester / 2}${sel.section} · Lab group G${sel.semester / 2}${sel.group}</p></div>
        </header>
        <div class="tabs" role="tablist" aria-label="Academics">${Object.keys(TABS).map((t) => `<button type="button" role="tab" aria-selected="${t === tab}" class="tab-btn ${t === tab ? "is-active" : ""}" data-tab="${t}">${TABS[t]}</button>`).join("")}</div>
        <section>${body}</section>`;
      bind();
    }
    const redraw = () => ui.keepFocus(root, draw);

    function bind() {
      const all = (sel, fn) => root.querySelectorAll(sel).forEach(fn);
      all("[data-tab]", (b) => (b.onclick = () => {
        tab = b.getAttribute("data-tab");
        history.replaceState(null, "", `#/academics?tab=${tab}`);
        redraw();
      }));
      bindClassList(root, draw);

      if (tab === "timetable") {
        const pick = (id, key, conv = String) =>
          (root.querySelector(id).onchange = (e) => {
            store.setPlan({ [key]: conv(e.target.value) });
            target = Math.min(10, Math.ceil(store.currentCgpa() * 10) / 10);
            redraw();
          });
        pick("#pp-branch", "branch");
        pick("#pp-sem", "semester", Number);
        pick("#pp-section", "section", Number);
        pick("#pp-group", "group", Number);
        all("[data-view]", (b) => (b.onclick = () => ((view = b.getAttribute("data-view")), redraw())));
        all("[data-date-tab]", (b) => (b.onclick = () => ((date = b.getAttribute("data-date-tab")), redraw())));
        root.querySelector("#tt-ics").onclick = () => {
          const s = store.get().plan;
          ui.download(`timetable-${s.branch}-sem${s.semester}-G${s.semester / 2}${s.group}.ics`, plan.timetableIcs(s), "text/calendar");
          ui.toast("Downloaded. Open the file, or import it in Google Calendar settings.");
        };
      }

      if (tab === "attendance") {
        all("[data-away]", (b) => (b.onclick = () => {
          const d = b.getAttribute("data-away");
          away = away.includes(d) ? away.filter((x) => x !== d) : [...away, d];
          redraw();
        }));
        all("[data-att]", (b) => (b.onclick = () => {
          store.markAttendance(b.getAttribute("data-code"), Number(b.getAttribute("data-att")), 1);
          redraw();
        }));
        all("[data-att-reset]", (b) => (b.onclick = () => {
          store.resetAttendance(b.getAttribute("data-att-reset"));
          ui.toast("Back to the sample numbers.");
          redraw();
        }));
      }

      if (tab === "cgpa") {
        const setGrade = (i, patch) => {
          store.setGrades(store.get().grades.map((g, n) => (n === i ? { ...g, ...patch } : g)));
          redraw();
        };
        all("[data-grade-name]", (el) => (el.onchange = () => setGrade(Number(el.getAttribute("data-grade-name")), { name: el.value })));
        all("[data-grade-cr]", (el) => (el.onchange = () => setGrade(Number(el.getAttribute("data-grade-cr")), { credits: Math.max(1, Math.min(10, Number(el.value) || 1)) })));
        all("[data-grade-sel]", (el) => (el.onchange = () => setGrade(Number(el.getAttribute("data-grade-sel")), { grade: el.value })));
        all("[data-grade-del]", (el) => (el.onclick = () => {
          store.setGrades(store.get().grades.filter((_, n) => n !== Number(el.getAttribute("data-grade-del"))));
          redraw();
        }));
        root.querySelector("#add-grade-row").onclick = () => {
          store.setGrades([...store.get().grades, { id: "g-" + Date.now(), code: "ELEC", name: "New course", credits: 3, grade: "AB" }]);
          redraw();
        };
        root.querySelector("#cg-target").oninput = (e) => {
          target = Number(e.target.value);
          // Update only the text so the slider keeps moving under the finger
          const box = document.createElement("div");
          box.innerHTML = cgpaTab(target);
          root.querySelector("label[for=cg-target]").textContent = box.querySelector("label[for=cg-target]").textContent;
          root.querySelector("#cg-verdict").textContent = box.querySelector("#cg-verdict").textContent;
        };
        root.querySelector("#cg-prior-cr").onchange = (e) => {
          store.updateProfile({ priorCredits: Math.max(0, Number(e.target.value) || 0) });
          redraw();
        };
        root.querySelector("#cg-prior-val").onchange = (e) => {
          store.updateProfile({ priorCgpa: Math.min(10, Math.max(0, Number(e.target.value) || 0)) });
          redraw();
        };
      }
    }

    draw();
  }

  window.OneIIITG.classList = { html: classListHtml, bind: bindClassList };
  window.OneIIITG.views.academics = renderAcademics;
})();
