/* =========================================================
   OneIIITG — Portal Home: what matters to a student today
   ========================================================= */

window.OneIIITG = window.OneIIITG || {};
window.OneIIITG.views = window.OneIIITG.views || {};

(function () {
  const D = window.OneIIITG.DATA;
  const store = window.OneIIITG.store;
  const ui = window.OneIIITG.ui;
  const plan = window.OneIIITG.plan;
  const esc = ui.esc;

  function minutesText(n) {
    if (n < 60) return `${n} min`;
    const h = Math.floor(n / 60);
    return n % 60 ? `${h} h ${n % 60} min` : `${h} h`;
  }

  function liveHtml() {
    const { current, next, mins } = plan.liveClass(store.get().plan);
    const today = plan.todayIso();
    const main = current || next;
    if (!main) return "";
    const heading = current
      ? `Class now · ends in ${minutesText(plan.toMin(current.end) - mins)}`
      : next.date === today
      ? `Next class · in ${minutesText(plan.toMin(next.start) - mins)}`
      : `Next class · ${plan.relDay(next.date)}, ${plan.fmtTime(next.start)}`;
    const then = current && next && next.date === today ? `Then ${next.name} at ${plan.fmtTime(next.start)}` : `${plan.fmtTime(main.start)} to ${plan.fmtTime(main.end)}`;
    const meal = plan.liveMeal();
    const menu = D.messMenu.days[meal.day][meal.meal];
    return `
      <a href="#/academics" class="live-card live-class">
        <span class="live-label">${esc(heading)}</span>
        <strong>${esc(main.name)}</strong>
        <span>${esc(main.room)} · ${esc(main.instructor)}</span>
        <span class="live-foot">${esc(then)}</span>
      </a>
      <a href="#/mess" class="live-card live-meal">
        <span class="live-label">${meal.meal} · ${meal.serving ? `open till ${plan.fmtTime(meal.end)}` : `${meal.date === today ? "from" : "tomorrow from"} ${plan.fmtTime(meal.start)}`}</span>
        <strong>${esc(menu.split(", ").slice(0, 2).join(", "))}</strong>
        <span>${esc(menu.split(", ").slice(2).join(", "))}</span>
        <span class="live-foot">See the full menu</span>
      </a>`;
  }

  // The clock on the live cards keeps moving while the page is open
  setInterval(() => {
    const el = document.getElementById("live-row");
    if (el && !el.contains(document.activeElement)) el.innerHTML = liveHtml();
  }, 30000);

  function openTaskModal(redraw) {
    const today = plan.todayIso();
    ui.openModal({
      title: "Add a task",
      body: `
        <form class="form-grid">
          <div class="field span-2"><label for="tk-title">What do you need to do?</label><input type="text" class="input" id="tk-title" placeholder="e.g., Finish lab record" /></div>
          <div class="field"><label for="tk-due">Due date</label><input type="date" class="input" id="tk-due" min="${today}" value="${plan.addDays(today, 1)}" /></div>
          <div class="field"><label for="tk-tag">For</label><select class="select" id="tk-tag">${["Personal", ...store.courses().map((c) => c.code), "Admin"].map((x) => `<option>${x}</option>`).join("")}</select></div>
        </form>`,
      footer: `<button type="button" class="btn" id="tk-cancel">Cancel</button><button type="button" class="btn btn-primary" id="tk-add">Add task</button>`
    });
    document.getElementById("tk-cancel").onclick = ui.closeModal;
    document.getElementById("tk-add").onclick = () => {
      const title = document.getElementById("tk-title").value.trim();
      if (!title) return ui.toast("Write what you need to do.");
      if (!store.addTask({ title, tag: document.getElementById("tk-tag").value, due: document.getElementById("tk-due").value || today })) return;
      ui.closeModal();
      ui.toast("Task added.");
      redraw();
    };
  }

  function examCard() {
    const exams = window.OneIIITG.exams;
    const { plan: sel, profile } = store.get();
    const next = exams.nextExam(sel);
    const latest = exams.messages(sel, profile.rollNo).find((m) => m.kind === "Marks");
    if (!next && !latest) return "";
    const seat = next && exams.seating(plan.findCourse(next.code), next, sel, profile.rollNo);
    return `<section class="sp-card">
      <div class="sp-card-head"><h2 class="sp-card-title">Exams</h2><a href="#/exams?tab=messages" class="inline-link">Messages (${store.examUnread()} new)</a></div>
      ${next ? `<a class="sp-list-item" href="#/exams?code=${next.code}&exam=${next.id}&part=seating"><div><strong class="row-title">${next.code} ${next.name}: seat ${seat.label}, ${esc(seat.room)}</strong><span class="text-xs muted">${plan.relDay(next.date)}, ${plan.fmtTime(next.start)}</span></div><span class="sp-pill sp-pill-blue">Seating</span></a>` : ""}
      ${latest ? `<a class="sp-list-item" href="#/exams?code=${latest.code}&exam=${latest.exam}&part=marks"><div><strong class="row-title">${esc(latest.title)}</strong><span class="text-xs muted">${esc(latest.text)}</span></div><span class="sp-pill sp-pill-green">Marks</span></a>` : ""}
    </section>`;
  }

  function renderHome(root) {
    function draw() {
      const state = store.get();
      const today = plan.todayIso();
      const hour = new Date().getHours();
      const greeting = hour < 12 ? "Good morning" : hour < 17 ? "Good afternoon" : "Good evening";
      const overall = plan.pct(store.overallAttendance());
      const low = store.courses().filter((c) => plan.pct(store.attendanceOf(c.code)) < 75);
      const tasks = [...state.tasks].sort((a, b) => a.done - b.done || a.due.localeCompare(b.due));
      const open = tasks.filter((t) => !t.done).length;
      const unread = store.allNotices().filter((n) => !state.readNotices.includes(n.id)).slice(0, 3);
      const events = D.events.filter((e) => e.date >= today).sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time)).slice(0, 3);

      root.innerHTML = `
        <div class="sp-greeting">
          <div>
            <h1>${greeting}, ${esc((state.profile.name || "Student").split(/\s+/)[0])}</h1>
            <p>${new Date().toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long" })} · ${state.plan.branch} Semester ${D.semesters[state.plan.semester]}</p>
          </div>
        </div>

        <div class="live-row" id="live-row">${liveHtml()}</div>

        <nav class="quick-row" aria-label="Quick links">
          <a href="#/exams">📝 Exams & marks</a>
          <a href="#/library">📄 Past papers</a>
          <a href="#/academics?tab=attendance">✅ Attendance</a>
          <a href="#/academics?tab=cgpa">🎯 CGPA planner</a>
          <a href="#/cabs">🚕 Share a cab</a>
          <a href="#/lostfound">🔍 Lost & Found</a>
          <a href="#/contacts">☎️ Contacts</a>
        </nav>

        <div class="sp-feed-grid">
          <div class="stack">
            <section class="sp-card">
              <div class="sp-card-head"><h2 class="sp-card-title">Today's classes</h2><a href="#/academics" class="inline-link">Full timetable</a></div>
              ${window.OneIIITG.classList.html(today)}
            </section>

            <section class="sp-card">
              <div class="sp-card-head"><h2 class="sp-card-title">Unread notices (${store.unreadCount()})</h2><a href="#/notices" class="inline-link">All notices</a></div>
              ${
                unread.length
                  ? unread
                      .map(
                        (n) => `<a href="#/notices?open=${encodeURIComponent(n.id)}" class="sp-list-item"><div><strong class="row-title">${esc(n.title)}</strong><span class="text-xs muted">${esc(n.source)} · ${ui.formatDateShort(n.date)}</span></div>${n.category === "Urgent" ? `<span class="sp-pill sp-pill-red">Urgent</span>` : ""}</a>`
                      )
                      .join("")
                  : `<div class="sp-card-body text-sm muted">You've read everything.</div>`
              }
            </section>
          </div>

          <div class="stack">
            ${examCard()}
            <a href="#/academics?tab=attendance" class="sp-card att-summary">
              <div class="att-ring" style="--p:${overall};--c:var(${overall >= 75 ? "--ok" : "--danger"});"><span>${Math.floor(overall)}%</span></div>
              <div><strong class="row-title">Attendance</strong><span class="text-sm muted">${low.length ? `Below 75% in ${esc(low.map((c) => c.code).join(", "))}` : "Every course is at 75% or above"}</span></div>
            </a>

            <section class="sp-card">
              <div class="sp-card-head"><h2 class="sp-card-title">My tasks (${open})</h2><button type="button" class="btn btn-sm" id="task-add">+ Add</button></div>
              ${
                tasks.length
                  ? tasks
                      .map((t) => {
                        const late = !t.done && t.due < today;
                        return `<div class="task-row ${t.done ? "is-done" : ""}">
                          <label><input type="checkbox" data-task="${esc(t.id)}" ${t.done ? "checked" : ""} /><span><span class="task-title">${esc(t.title)}</span><span class="text-xs ${late ? "is-late" : "muted"}">${esc(t.tag)} · ${late ? "Overdue, " : ""}${plan.relDay(t.due)}</span></span></label>
                          <button type="button" class="btn btn-sm btn-ghost" data-task-del="${esc(t.id)}" aria-label="Delete ${esc(t.title)}">✕</button>
                        </div>`;
                      })
                      .join("")
                  : `<div class="sp-card-body text-sm muted">Nothing here. Add an assignment or a deadline.</div>`
              }
            </section>

            <section class="sp-card">
              <div class="sp-card-head"><h2 class="sp-card-title">Coming up on campus</h2><a href="#/calendar" class="inline-link">Calendar</a></div>
              ${events
                .map((e) => {
                  const going = state.rsvps.includes(e.id);
                  return `<div class="sp-list-item"><div><strong class="row-title">${esc(e.title)}</strong><span class="text-xs muted">${plan.relDay(e.date)}, ${plan.fmtTime(e.time)} · ${esc(e.venue)}</span></div><button type="button" class="btn btn-sm ${going ? "is-active" : ""}" aria-pressed="${going}" data-rsvp="${esc(e.id)}">${going ? "Going" : "RSVP"}</button></div>`;
                })
                .join("")}
            </section>
          </div>
        </div>`;

      const redraw = () => ui.keepFocus(root, draw);
      window.OneIIITG.classList.bind(root, draw);
      root.querySelector("#task-add").onclick = () => openTaskModal(draw);
      root.querySelectorAll("[data-task]").forEach((el) => (el.onchange = () => {
        if (store.toggleTask(el.getAttribute("data-task"))) ui.toast("Done. Nice work.");
        redraw();
      }));
      root.querySelectorAll("[data-task-del]").forEach((el) => (el.onclick = () => {
        store.deleteTask(el.getAttribute("data-task-del"));
        ui.toast("Task deleted.");
        redraw();
      }));
      root.querySelectorAll("[data-rsvp]").forEach((el) => (el.onclick = () => {
        ui.toast(store.toggleRsvp(el.getAttribute("data-rsvp")) ? "You're going." : "RSVP cancelled.");
        redraw();
      }));
    }
    draw();
  }

  window.OneIIITG.views.portal = renderHome;
})();
