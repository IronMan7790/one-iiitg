/* =========================================================
   OneIIITG — Mess menu with ratings, and hostel issues
   ========================================================= */

window.OneIIITG = window.OneIIITG || {};
window.OneIIITG.views = window.OneIIITG.views || {};

(function () {
  const D = window.OneIIITG.DATA;
  const store = window.OneIIITG.store;
  const ui = window.OneIIITG.ui;
  const plan = window.OneIIITG.plan;
  const esc = ui.esc;

  const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  const CATEGORIES = ["Mess", "Wi-Fi / LAN", "Electrical", "Maintenance", "Cleanliness"];
  const STEPS = ["Open", "In Progress", "Resolved"];

  // Steady made-up rating (count and total) for each dish slot
  function sampleRating(day, meal) {
    const seed = DAYS.indexOf(day) * 4 + plan.MEALS.indexOf(meal);
    const count = 24 + ((seed * 13) % 41);
    return { count, sum: count * (3.1 + ((seed * 7) % 16) / 10) };
  }

  function renderMess(root) {
    const today = plan.todayIso();
    const todayName = plan.dayName(today);
    const monday = plan.addDays(today, -DAYS.indexOf(todayName));
    let day = todayName;
    let week = false;
    let filter = "Open";

    function mealCard(meal) {
      const date = plan.addDays(monday, DAYS.indexOf(day));
      const [start, end] = plan.mealTimes(day)[meal];
      const live = plan.liveMeal();
      const isLive = live.date === date && live.meal === meal;
      const mine = store.get().mealRatings[`${date}|${meal}`] || 0;
      const s = sampleRating(day, meal);
      const count = s.count + (mine ? 1 : 0);
      const now = new Date();
      const started = date < today || (date === today && now.getHours() * 60 + now.getMinutes() >= plan.toMin(start));
      return `
        <article class="sp-meal-card ${isLive ? "is-live" : ""}">
          <div><span class="sp-meal-name">${meal}</span>${isLive ? `<span class="sp-pill sp-pill-green">${live.serving ? "Serving now" : "Up next"}</span>` : ""}</div>
          <span class="sp-meal-time">${plan.fmtTime(start)} to ${plan.fmtTime(end)}</span>
          <ul class="meal-list">${D.messMenu.days[day][meal].split(", ").map((x) => `<li>${esc(x)}</li>`).join("")}</ul>
          <div class="meal-rate">
            <span class="text-xs muted">${((s.sum + mine) / count).toFixed(1)} ★ from ${count} students</span>
            ${
              started
                ? `<div class="stars" role="group" aria-label="Rate ${meal}">${[1, 2, 3, 4, 5].map((n) => `<button type="button" class="${n <= mine ? "is-on" : ""}" aria-pressed="${n === mine}" aria-label="${n} star${n > 1 ? "s" : ""}" data-rate="${n}" data-rate-key="${date}|${meal}">★</button>`).join("")}</div>`
                : `<span class="text-xs muted">You can rate it once it's served</span>`
            }
          </div>
        </article>`;
    }

    const weekTable = () => `
      <div class="table-wrap"><table class="data-table week-menu">
        <thead><tr><th>Day</th>${plan.MEALS.map((m) => `<th>${m}</th>`).join("")}</tr></thead>
        <tbody>${DAYS.map((d) => `<tr class="${d === todayName ? "is-today" : ""}"><th>${d}</th>${plan.MEALS.map((m) => `<td>${esc(D.messMenu.days[d][m])}</td>`).join("")}</tr>`).join("")}</tbody>
      </table></div>`;

    function issueCard(item) {
      const step = STEPS.indexOf(item.status);
      return `
        <article class="issue-row">
          <button type="button" class="vote ${item.upvoted ? "is-on" : ""}" aria-pressed="${item.upvoted}" aria-label="I have this problem too, ${item.votes} votes" data-hi-up="${esc(item.id)}">▲<span>${item.votes}</span></button>
          <div class="issue-main">
            <strong class="row-title">${esc(item.title)}</strong>
            <p class="text-sm muted">${esc(item.desc)}</p>
            <span class="text-xs muted">${esc(item.category)} · ${esc(item.location)} · ${ui.formatDateShort(item.date)}${item.isMine ? " · Reported by you" : ""}</span>
            <ol class="steps" aria-label="Status: ${esc(item.status)}">${STEPS.map((s, i) => `<li class="${i <= step ? "is-on" : ""}">${s}</li>`).join("")}</ol>
          </div>
          ${item.isMine ? `<button type="button" class="btn btn-sm" data-hi-res="${esc(item.id)}">${item.status === "Resolved" ? "Reopen" : "It's fixed"}</button>` : ""}
        </article>`;
    }

    function openIssueModal() {
      const p = store.get().profile;
      ui.openModal({
        title: "Report a hostel or mess problem",
        body: `
          <form class="form-grid">
            <div class="field span-2"><label for="hi-title">What's wrong?</label><input type="text" class="input" id="hi-title" placeholder="e.g., LAN port not working" /></div>
            <div class="field"><label for="hi-cat">Type</label><select class="select" id="hi-cat">${CATEGORIES.map((c) => `<option>${c}</option>`).join("")}</select></div>
            <div class="field"><label for="hi-loc">Where</label><input type="text" class="input" id="hi-loc" value="${esc(p.hostel)}" /></div>
            <div class="field span-2"><label for="hi-desc">Details (optional)</label><textarea class="textarea" id="hi-desc" placeholder="When did it start? Who else is affected?"></textarea></div>
          </form>`,
        footer: `<button type="button" class="btn" id="hi-cancel">Cancel</button><button type="button" class="btn btn-primary" id="hi-submit">Report problem</button>`
      });
      const val = (id) => document.getElementById(id).value.trim();
      document.getElementById("hi-cancel").onclick = ui.closeModal;
      document.getElementById("hi-submit").onclick = () => {
        if (!val("hi-title")) return ui.toast("Write what's wrong first.");
        if (!store.addHostelIssue({ title: val("hi-title"), category: val("hi-cat"), location: val("hi-loc") || "Hostel", reporter: p.name, desc: val("hi-desc") })) return;
        filter = "Open";
        ui.closeModal();
        ui.toast("Problem reported.");
        draw();
      };
    }

    function draw() {
      const all = store.allHostelIssues();
      const test = { Open: (i) => i.status !== "Resolved", Mine: (i) => i.isMine, Resolved: (i) => i.status === "Resolved" };
      const issues = all.filter(test[filter] || ((i) => i.category === filter)).sort((a, b) => b.votes - a.votes);
      root.innerHTML = `
        <header class="page-head">
          <div class="page-head-left"><h1 class="page-title">Mess & Hostel</h1><p class="page-desc">Sample menu based on IIITDM Jabalpur's mess. Snacks are made up.</p></div>
          <div class="page-actions"><button type="button" class="btn btn-primary" id="hi-add">Report a problem</button></div>
        </header>

        <section>
          <div class="section-bar">
            <h2 class="section-title">Menu</h2>
            <div class="chip-row"><button type="button" class="chip ${week ? "is-active" : ""}" aria-pressed="${week}" id="ms-week">Whole week</button></div>
          </div>
          ${
            week
              ? weekTable()
              : `<div class="day-tabs" role="group" aria-label="Choose a day">${DAYS.map((d, i) => `<button type="button" class="day-tab ${d === day ? "is-active" : ""}" aria-pressed="${d === day}" data-mday="${d}"><span>${d === todayName ? "Today" : d}</span><strong>${plan.parseIso(plan.addDays(monday, i)).getDate()}</strong></button>`).join("")}</div>
                 <div class="sp-meal-grid">${plan.MEALS.map(mealCard).join("")}</div>`
          }
          <p class="text-xs muted" style="margin-top:10px;">Every day: ${esc(D.messMenu.common)}</p>
        </section>

        <section style="margin-top:36px;">
          <div class="section-bar"><h2 class="section-title">Hostel and mess problems</h2></div>
          <div class="chip-row" style="margin:12px 0;">${["Open", "Mine", ...CATEGORIES, "Resolved"].map((f) => `<button type="button" class="chip ${filter === f ? "is-active" : ""}" aria-pressed="${filter === f}" data-if="${esc(f)}">${esc(f)} <span class="chip-count">${all.filter(test[f] || ((i) => i.category === f)).length}</span></button>`).join("")}</div>
          <div class="sp-card">${issues.length ? issues.map(issueCard).join("") : `<div class="sp-card-body text-sm muted">Nothing here.</div>`}</div>
        </section>`;

      const redraw = () => ui.keepFocus(root, draw);
      const each = (sel, fn) => root.querySelectorAll(sel).forEach((b) => (b.onclick = () => fn(b)));
      root.querySelector("#hi-add").onclick = openIssueModal;
      root.querySelector("#ms-week").onclick = () => ((week = !week), redraw());
      each("[data-mday]", (b) => ((day = b.getAttribute("data-mday")), redraw()));
      each("[data-if]", (b) => ((filter = b.getAttribute("data-if")), redraw()));
      each("[data-rate]", (b) => {
        const [date, meal] = b.getAttribute("data-rate-key").split("|");
        store.rateMeal(date, meal, Number(b.getAttribute("data-rate")));
        redraw();
      });
      each("[data-hi-up]", (b) => (store.toggleIssueUpvote(b.getAttribute("data-hi-up")), redraw()));
      each("[data-hi-res]", (b) => {
        ui.toast(store.toggleIssueResolved(b.getAttribute("data-hi-res")) ? "Marked as fixed." : "Problem reopened.");
        redraw();
      });
    }
    draw();
  }

  window.OneIIITG.views.mess = renderMess;
})();
