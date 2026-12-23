/* =========================================================
   OneIIITG — Exams & Marks
   Subject -> exam -> seating / question paper / marks
   ========================================================= */

window.OneIIITG = window.OneIIITG || {};
window.OneIIITG.views = window.OneIIITG.views || {};

(function () {
  const store = window.OneIIITG.store;
  const ui = window.OneIIITG.ui;
  const plan = window.OneIIITG.plan;
  const exams = window.OneIIITG.exams;
  const esc = ui.esc;

  const STATUS = { announced: "Marks out", awaited: "Marks awaited", seated: "Seating out", later: "Coming up" };
  const PILL = { announced: "sp-pill-green", awaited: "sp-pill-amber", seated: "sp-pill-blue", later: "" };
  const FIRST_PART = { announced: "marks", awaited: "paper", seated: "seating", later: "seating" };
  const PARTS = { seating: "Seating", paper: "Question paper", marks: "Marks" };
  const num = (n) => String(Math.round(n * 10) / 10);
  const signed = (n) => (Math.abs(n) < 0.05 ? "the same as" : `${num(Math.abs(n))} ${n > 0 ? "higher than" : "lower than"}`);
  const when = (x) => `${ui.formatDateFull(x.date)}, ${plan.fmtTime(x.start)} to ${plan.fmtTime(x.end)}`;

  /* ---------- Seating ---------- */
  function seatingHtml(course, exam, sel) {
    if (exam.status === "later") {
      return `<div class="empty-state"><strong>Seating isn't out yet.</strong><span class="text-sm">The exam is planned for ${when(exam)}. Seating comes out 5 days before.</span></div>`;
    }
    const s = exams.seating(course, exam, sel, store.get().profile.rollNo);
    const over = exam.status !== "seated";
    const word = exams.kindOf(course) === "lab" ? "Lab group" : "Section";
    return `
      <div class="grid-2 exam-grid">
        <section class="sp-card">
          <div class="sp-card-body">
            <p class="text-sm muted">${over ? "This exam is over. Your seat was" : "Your seat"}</p>
            <p class="seat-big">${s.label} <span>in ${esc(s.room)}</span></p>
            <p class="text-sm">${when(exam)}</p>
            <div class="seat-map" role="img" aria-label="Seat map. Your seat is row ${s.label[0]}, seat ${s.col + 1}.">
              <div class="seat-front">Front of the room</div>
              ${Array.from({ length: s.rows }, (_, r) => `<div class="seat-row"><b>${"ABCDEFG"[r]}</b>${Array.from({ length: s.cols }, (_, c) => `<i class="${r === s.row && c === s.col ? "is-me" : ""}">${r === s.row && c === s.col ? "You" : ""}</i>`).join("")}</div>`).join("")}
            </div>
          </div>
        </section>
        <div class="stack">
          <section class="sp-card">
            <div class="sp-card-head"><h3 class="sp-card-title">Rooms</h3></div>
            <table class="data-table"><thead><tr><th>${word}</th><th>Room</th></tr></thead><tbody>
              ${s.rooms.map((r) => `<tr class="${r.isMine ? "is-mine" : ""}"><td>${r.name}${r.isMine ? " (you)" : ""}</td><td>${esc(r.room)}</td></tr>`).join("")}
            </tbody></table>
          </section>
          ${
            over
              ? ""
              : `<section class="sp-card"><div class="sp-card-head"><h3 class="sp-card-title">Before you go</h3></div><ul class="exam-tips">
                  <li>Be there 15 minutes early.</li><li>Carry your institute ID card.</li><li>Phones and smartwatches stay outside.</li></ul>
                  <div class="sp-card-body" style="padding-top:0;"><button type="button" class="btn btn-sm" id="ex-ics">Add to my calendar</button></div></section>`
          }
        </div>
      </div>`;
  }

  /* ---------- Question paper ---------- */
  function paperHtml(course, exam) {
    if (exam.status === "seated" || exam.status === "later") {
      return `
        <section class="sp-card"><div class="sp-card-body">
          <strong class="row-title">The paper will be here after the exam.</strong>
          <p class="text-sm muted" style="margin:4px 0 12px;">Topics to prepare: ${esc(course.topics.join(", "))}.</p>
          <a class="btn btn-sm btn-primary" href="#/library?code=${course.code}">Practise with past papers</a>
        </div></section>`;
    }
    const doc = exams.paper(course, exam);
    return `
      <div class="paper exam-paper"><p class="paper-tag">SAMPLE, NOT A REAL PAPER</p><h3>${course.code} ${esc(course.name)}: ${exam.name}</h3>
        <p>${esc(doc.meta)}<br />${ui.formatDateFull(exam.date)}</p>${doc.lines.map((l) => `<p>${esc(l)}</p>`).join("")}</div>
      <button type="button" class="btn btn-sm" id="ex-paper" style="margin-top:12px;">Download paper</button>`;
  }

  /* ---------- Marks ---------- */
  function rangeChart(r, exam) {
    const at = (v) => `${(v / exam.max) * 100}%`;
    return `
      <div class="range-chart">
        ${r.units
          .map(
            (u) => `<div class="range-row ${u.isMine ? "is-mine" : ""}">
              <span class="range-name">${u.name}${u.isMine ? "<small>you</small>" : ""}</span>
              <div class="range-track" tabindex="0" aria-label="${u.name}: average ${num(u.avg)}, highest ${u.high}, lowest ${u.low}" data-tip="${u.name}: average ${num(u.avg)}, highest ${u.high}, lowest ${u.low}">
                <span class="range-bar" style="left:${at(u.low)};width:${at(u.high - u.low)};"></span>
                <span class="range-dot" style="left:${at(u.avg)};"></span>
                <span class="range-me" style="left:${at(r.mine)};"></span>
              </div>
              <span class="range-avg">${num(u.avg)}</span>
            </div>`
          )
          .join("")}
        <div class="range-row range-axis" aria-hidden="true"><span></span><div>${[0, 0.25, 0.5, 0.75, 1].map((f) => `<span style="left:${f * 100}%;">${num(exam.max * f)}</span>`).join("")}</div><span>Avg</span></div>
      </div>
      <div class="chart-key" aria-hidden="true"><span><i class="key-bar"></i>Lowest to highest</span><span><i class="key-dot"></i>Average</span><span><i class="key-me"></i>Your marks (${r.mine})</span></div>`;
  }

  function spreadChart(r, exam) {
    const top = Math.max(...r.bins);
    const size = exam.max / 10;
    return `
      <div class="spread">
        ${r.bins
          .map((n, i) => {
            const label = `${num(i * size)} to ${i === 9 ? "" : "under "}${num((i + 1) * size)} marks: ${n} student${n === 1 ? "" : "s"}${i === r.myBin ? ", including you" : ""}`;
            return `<div class="spread-col ${i === r.myBin ? "is-mine" : ""}" tabindex="0" aria-label="${label}" data-tip="${label}"><small>${i === r.myBin ? "You" : ""}</small><i style="height:${(n / top) * 100}px;"></i><span>${num(i * size)}</span></div>`;
          })
          .join("")}
      </div>
      <p class="text-xs muted" style="text-align:center;">Marks out of ${exam.max}. Taller bars mean more students.</p>`;
  }

  function marksHtml(course, exam, sel, pair) {
    if (exam.status === "awaited") {
      return `<div class="empty-state"><strong>Marks aren't announced yet.</strong><span class="text-sm">The exam was on ${ui.formatDateFull(exam.date)}. You'll get a message here when they're out.</span></div>`;
    }
    if (exam.status !== "announced") {
      return `<div class="empty-state"><strong>This exam hasn't happened yet.</strong><span class="text-sm">It's on ${when(exam)}.</span></div>`;
    }
    const r = exams.results(course, exam, sel);
    const word = exams.kindOf(course) === "lab" ? "lab groups" : "sections";
    const one = r.units.find((u) => u.name === pair[0]) || r.units.find((u) => u.isMine);
    const two = r.units.find((u) => u.name === pair[1] && u !== one) || r.units.find((u) => u !== one);
    const pick = (id, chosen) => `<select class="select" id="${id}" aria-label="Choose a section or group">${r.units.map((u) => `<option ${u === chosen ? "selected" : ""}>${u.name}</option>`).join("")}</select>`;
    const tile = (label, value, note = "", cls = "") => `<div class="mark-tile ${cls}"><span>${label}</span><strong>${value}</strong><small>${note}</small></div>`;
    return `
      <div class="mark-tiles">
        ${tile("Your marks", `${r.mine}<em>/${exam.max}</em>`, `Higher than ${r.below}% of students`, "is-me")}
        ${tile("Average", num(r.all.avg), `You are ${signed(r.mine - r.all.avg)} average`)}
        ${tile("Highest", r.all.high, `in ${r.units.filter((u) => u.high === r.all.high).map((u) => u.name).join(", ")}`)}
        ${tile("Lowest", r.all.low, `in ${r.units.filter((u) => u.low === r.all.low).map((u) => u.name).join(", ")}`)}
      </div>
      <section class="sp-card chart-card">
        <div class="sp-card-head"><h3 class="sp-card-title">Compare ${word}</h3></div>
        <div class="sp-card-body">
          ${rangeChart(r, exam)}
          <div class="pair">
            ${pick("ex-one", one)}<span>against</span>${pick("ex-two", two)}
            <p role="status">${one.name}'s average is <strong>${signed(one.avg - two.avg)}</strong> ${two.name}'s. Its highest is ${signed(one.high - two.high)}, and its lowest is ${signed(one.low - two.low)}, ${two.name}'s.</p>
          </div>
        </div>
        <div class="table-scroll"><table class="data-table"><thead><tr><th>${word === "sections" ? "Section" : "Group"}</th><th>Students</th><th>Average</th><th>Highest</th><th>Lowest</th></tr></thead><tbody>
          ${r.units.map((u) => `<tr class="${u.isMine ? "is-mine" : ""}"><td>${u.name}${u.isMine ? " (you)" : ""}</td><td>${u.count}</td><td>${num(u.avg)}</td><td>${u.high}</td><td>${u.low}</td></tr>`).join("")}
          <tr class="is-total"><td>All</td><td>${r.all.count}</td><td>${num(r.all.avg)}</td><td>${r.all.high}</td><td>${r.all.low}</td></tr>
        </tbody></table></div>
      </section>
      <section class="sp-card chart-card">
        <div class="sp-card-head"><h3 class="sp-card-title">How everyone scored</h3></div>
        <div class="sp-card-body">${spreadChart(r, exam)}</div>
      </section>
      <p class="text-xs muted">All marks are dummy data. Other students' marks are never listed by name.</p>`;
  }

  /* ---------- My marks across all subjects ---------- */
  function overviewHtml(sel) {
    const table = (kind, heading) => {
      const list = store.courses().filter((c) => exams.kindOf(c) === kind);
      if (!list.length) return "";
      const head = exams.forCourse(list[0], sel);
      return `
        <section class="sp-card" style="margin-bottom:18px;">
          <div class="sp-card-head"><h2 class="sp-card-title">${heading}</h2></div>
          <div class="table-scroll"><table class="data-table marks-table">
            <thead><tr><th>Subject</th>${head.map((x) => `<th>${x.name} (${x.max})</th>`).join("")}<th>So far</th></tr></thead>
            <tbody>${list
              .map((c) => {
                const t = exams.total(c, sel);
                return `<tr><td><strong>${c.code}</strong><br /><span class="text-xs muted">${esc(c.name)}</span></td>${exams
                  .forCourse(c, sel)
                  .map((x) => `<td><button type="button" class="link-btn" data-ex-go="${c.code}|${x.id}">${x.status === "announced" ? `<strong>${exams.myMarks(c.code, x)}</strong>` : x.status === "awaited" ? "Awaited" : ui.formatDateShort(x.date)}</button></td>`)
                  .join("")}<td><strong>${num(t.got)}</strong> / ${t.outOf}</td></tr>`;
              })
              .join("")}</tbody>
          </table></div>
        </section>`;
    };
    return table("theory", "Theory") + table("lab", "Labs") + table("project", "Project") + `<p class="text-xs muted">Tap a mark or a date to open that exam.</p>`;
  }

  /* ---------- Messages ---------- */
  function messagesHtml(list, filter) {
    const read = store.get().readExamMsgs;
    const shown = list.filter((m) => filter === "All" || m.kind === filter);
    return `
      <div class="exam-bar">
        <div class="chip-row">${["All", "Seating", "Marks"].map((f) => `<button type="button" class="chip ${filter === f ? "is-active" : ""}" aria-pressed="${filter === f}" data-ex-filter="${f}">${f} <span class="chip-count">${f === "All" ? list.length : list.filter((m) => m.kind === f).length}</span></button>`).join("")}</div>
        <button type="button" class="btn btn-sm" id="ex-read-all" ${store.examUnread() ? "" : "disabled"}>Mark all as read</button>
      </div>
      <div class="sp-card">${
        shown
          .map((m) => {
            const isNew = !read.includes(m.id);
            return `<button type="button" class="msg-row ${isNew ? "is-new" : ""}" data-ex-msg="${m.id}">
              <span class="sp-pill ${m.kind === "Seating" ? "sp-pill-blue" : "sp-pill-green"}">${m.kind}</span>
              <span class="msg-main"><strong class="row-title">${esc(m.title)}</strong><span class="text-sm muted">${esc(m.text)}</span></span>
              <span class="text-xs muted">${isNew ? "<b>New</b> · " : ""}${ui.formatDateShort(m.posted)}</span>
            </button>`;
          })
          .join("") || `<div class="sp-card-body text-sm muted">No messages.</div>`
      }</div>`;
  }

  /* ---------- Page ---------- */
  function renderExams(root, params) {
    const courses = () => store.courses();
    const find = (code) => courses().find((c) => c.code === code);
    let tab = ["subjects", "overview", "messages"].includes(params.get("tab")) ? params.get("tab") : "subjects";
    let course = find(params.get("code")) || courses()[0];
    let examId;
    let part;
    let pair = [];
    let filter = "All";

    function openExam(id, wantedPart) {
      const list = exams.forCourse(course, store.get().plan);
      // With no exam asked for, open the latest one with marks
      const exam = list.find((x) => x.id === id) || list.filter((x) => x.status === "announced").pop() || list[0];
      examId = exam.id;
      part = PARTS[wantedPart] ? wantedPart : FIRST_PART[exam.status];
      pair = [];
    }
    openExam(params.get("exam"), params.get("part"));

    function subjectsHtml(sel) {
      const list = exams.forCourse(course, sel);
      const exam = list.find((x) => x.id === examId);
      const t = exams.total(course, sel);
      const body = { seating: () => seatingHtml(course, exam, sel), paper: () => paperHtml(course, exam), marks: () => marksHtml(course, exam, sel, pair) }[part]();
      return `
        <div class="exam-layout">
          <nav class="subject-list" aria-label="Subjects">
            ${courses().map((c) => `<button type="button" class="${c === course ? "is-active" : ""}" aria-pressed="${c === course}" data-ex-course="${c.code}"><strong>${esc(c.name)}</strong><span>${c.code}${exams.kindOf(c) === "lab" ? " · Lab" : ""}</span></button>`).join("")}
          </nav>
          <div class="exam-main">
            <div class="exam-title"><h2>${esc(course.name)}</h2><span class="text-sm muted">Marks so far: <strong>${num(t.got)} / ${t.outOf}</strong></span></div>
            <div class="exam-picker" role="group" aria-label="Choose an exam">
              ${list.map((x) => `<button type="button" class="${x.id === examId ? "is-active" : ""}" aria-pressed="${x.id === examId}" data-ex-exam="${x.id}"><strong>${x.name}</strong><span>${ui.formatDateShort(x.date)}</span><span class="sp-pill ${PILL[x.status]}">${STATUS[x.status]}</span></button>`).join("")}
            </div>
            <div class="tabs" role="tablist" aria-label="${exam.name}">${Object.keys(PARTS).map((p) => `<button type="button" role="tab" aria-selected="${p === part}" class="tab-btn ${p === part ? "is-active" : ""}" data-ex-part="${p}">${PARTS[p]}</button>`).join("")}</div>
            ${body}
          </div>
        </div>`;
    }

    function draw() {
      const { plan: sel, profile } = store.get();
      const list = exams.messages(sel, profile.rollNo);
      const unread = store.examUnread();
      const y = sel.semester / 2;
      history.replaceState(null, "", tab === "subjects" ? `#/exams?code=${course.code}&exam=${examId}&part=${part}` : `#/exams?tab=${tab}`);
      root.innerHTML = `
        <header class="page-head">
          <div class="page-head-left"><h1 class="page-title">Exams & Marks</h1><p class="page-desc">Section S${y}${sel.section} · Lab group G${y}${sel.group}. <a class="inline-link" href="#/academics">Change</a></p></div>
        </header>
        <div class="tabs" role="tablist" aria-label="Exams">
          ${[["subjects", "Subjects"], ["overview", "All my marks"], ["messages", `Messages${unread ? ` (${unread} new)` : ""}`]].map(([k, l]) => `<button type="button" role="tab" aria-selected="${tab === k}" class="tab-btn ${tab === k ? "is-active" : ""}" data-ex-tab="${k}">${l}</button>`).join("")}
        </div>
        ${tab === "subjects" ? subjectsHtml(sel) : tab === "overview" ? overviewHtml(sel) : messagesHtml(list, filter)}`;

      const redraw = () => ui.keepFocus(root, draw);
      const each = (attr, fn) => root.querySelectorAll(`[${attr}]`).forEach((b) => (b.onclick = () => fn(b.getAttribute(attr))));
      const on = (id, ev, fn) => root.querySelector(id) && (root.querySelector(id)[ev] = fn);
      const jump = (code, id, wanted) => {
        course = find(code);
        openExam(id, wanted);
        tab = "subjects";
        draw();
        window.scrollTo(0, 0);
      };
      each("data-ex-tab", (v) => ((tab = v), redraw()));
      each("data-ex-course", (v) => {
        course = find(v);
        openExam(examId); // stay on Quiz 2, for example, when the new subject has one
        redraw();
      });
      each("data-ex-exam", (v) => (openExam(v), redraw()));
      each("data-ex-part", (v) => ((part = v), redraw()));
      each("data-ex-go", (v) => jump(...v.split("|")));
      each("data-ex-filter", (v) => ((filter = v), redraw()));
      each("data-ex-msg", (id) => {
        const m = list.find((x) => x.id === id);
        store.readExamMsgs([id]);
        jump(m.code, m.exam, m.kind === "Seating" ? "seating" : "marks");
      });
      on("#ex-read-all", "onclick", () => (store.readExamMsgs(list.map((m) => m.id)), draw()));
      on("#ex-one", "onchange", (e) => {
        const other = root.querySelector("#ex-two").value;
        pair = [e.target.value, other];
        redraw();
      });
      on("#ex-two", "onchange", (e) => {
        const first = root.querySelector("#ex-one").value;
        if (first === e.target.value) ui.toast("Pick two different ones to compare.");
        pair = [first, e.target.value];
        redraw();
      });
      const exam = exams.forCourse(course, sel).find((x) => x.id === examId);
      on("#ex-ics", "onclick", () => {
        const s = exams.seating(course, exam, sel, profile.rollNo);
        ui.download(`${course.code}-${exam.id}.ics`, plan.icsFile([{ uid: `${course.code}-${exam.id}-${exam.date}`, title: `${course.code} ${exam.name} (seat ${s.label})`, place: s.room, date: exam.date, start: exam.start, end: exam.end }]), "text/calendar");
        ui.toast("Downloaded. Open the file to add it to your calendar.");
      });
      on("#ex-paper", "onclick", () => {
        const doc = exams.paper(course, exam);
        ui.download(`${course.code}-${exam.id}-sample.txt`, ["SAMPLE, NOT A REAL PAPER", "", `${course.code} ${course.name}`, exam.name, doc.meta, "", ...doc.lines, ""].join("\r\n"));
        ui.toast("Downloaded the sample paper.");
      });
    }
    draw();
  }

  window.OneIIITG.views.exams = renderExams;
})();
