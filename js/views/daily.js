/* =========================================================
   OneIIITG — Cab sharing and important contacts
   ========================================================= */

window.OneIIITG = window.OneIIITG || {};
window.OneIIITG.views = window.OneIIITG.views || {};

(function () {
  const D = window.OneIIITG.DATA;
  const store = window.OneIIITG.store;
  const ui = window.OneIIITG.ui;
  const plan = window.OneIIITG.plan;
  const esc = ui.esc;

  /* ---------- Cabs ---------- */
  function renderCabs(root) {
    let place = "All";
    let onlyMine = false;

    function openPost() {
      const today = plan.todayIso();
      const opts = (sel) => D.cabPlaces.map((p) => `<option ${p === sel ? "selected" : ""}>${p}</option>`).join("");
      ui.openModal({
        title: "Post a cab trip",
        body: `
          <form class="form-grid">
            <div class="field"><label for="cb-from">From</label><select class="select" id="cb-from">${opts("IIITG Campus")}</select></div>
            <div class="field"><label for="cb-to">To</label><select class="select" id="cb-to">${opts("Guwahati Airport")}</select></div>
            <div class="field"><label for="cb-date">Date</label><input type="date" class="input" id="cb-date" min="${today}" value="${plan.addDays(today, 1)}" /></div>
            <div class="field"><label for="cb-time">Leaving at</label><input type="time" class="input" id="cb-time" value="09:00" /></div>
            <div class="field"><label for="cb-seats">Total seats, including you</label><input type="number" class="input" id="cb-seats" min="2" max="7" value="4" /></div>
            <div class="field"><label for="cb-fare">Total fare (₹)</label><input type="number" class="input" id="cb-fare" min="0" value="600" /></div>
            <div class="field span-2"><label for="cb-note">Note (optional)</label><input type="text" class="input" id="cb-note" placeholder="e.g., Flight at 1 PM, two bags" /></div>
          </form>`,
        footer: `<button type="button" class="btn" id="cb-cancel">Cancel</button><button type="button" class="btn btn-primary" id="cb-go">Post trip</button>`
      });
      const val = (id) => document.getElementById(id).value.trim();
      document.getElementById("cb-cancel").onclick = ui.closeModal;
      document.getElementById("cb-go").onclick = () => {
        const now = new Date();
        const mins = now.getHours() * 60 + now.getMinutes();
        if (val("cb-from") === val("cb-to")) return ui.toast("Pick two different places.");
        if (!val("cb-date") || !val("cb-time")) return ui.toast("Add a date and time.");
        if (val("cb-date") < today || (val("cb-date") === today && plan.toMin(val("cb-time")) <= mins)) return ui.toast("That time has already passed.");
        const seats = Math.min(7, Math.max(2, Math.round(Number(val("cb-seats"))) || 4));
        if (!store.addCab({ from: val("cb-from"), to: val("cb-to"), date: val("cb-date"), time: val("cb-time"), seats, fare: Math.max(0, Number(val("cb-fare")) || 0), note: val("cb-note") })) return;
        place = "All";
        ui.closeModal();
        ui.toast("Trip posted.");
        draw();
      };
    }

    function card(c) {
      const left = c.seats - c.taken;
      const share = (n) => `₹${Math.ceil(c.fare / n)}`;
      return `
        <article class="sp-item-card">
          <div class="sp-item-top"><span class="text-sm"><strong>${plan.relDay(c.date)}</strong>, ${ui.formatDateShort(c.date)} · ${plan.fmtTime(c.time)}</span>${c.isMine ? `<span class="sp-pill sp-pill-blue">Your trip</span>` : c.joined ? `<span class="sp-pill sp-pill-green">Joined</span>` : ""}</div>
          <h2 class="sp-item-title">${esc(c.from)} → ${esc(c.to)}</h2>
          <div class="seats" role="img" aria-label="${c.taken} of ${c.seats} seats taken">${Array.from({ length: c.seats }, (_, i) => `<i class="${i < c.taken ? "is-on" : ""}"></i>`).join("")}<span class="text-xs muted">${left ? `${left} seat${left > 1 ? "s" : ""} left` : "Full"}</span></div>
          <p class="sp-item-desc">${esc(c.note || "No note added.")}</p>
          <div class="sp-item-meta"><span>${esc(c.host)}</span><span>${left && !c.joined && !c.isMine ? `You'd pay about <strong>${share(c.taken + 1)}</strong>` : `<strong>${share(c.taken)}</strong> each now`} (₹${c.fare} total)</span></div>
          <div class="sp-item-foot">${
            c.isMine
              ? `<button type="button" class="btn btn-sm btn-danger" data-cb-del="${esc(c.id)}">Cancel trip</button>`
              : `<button type="button" class="btn btn-sm ${c.joined ? "" : "btn-primary"}" data-cb-join="${esc(c.id)}" ${!left && !c.joined ? "disabled" : ""}>${c.joined ? "Leave trip" : left ? "Join trip" : "Full"}</button>`
          }</div>
        </article>`;
    }

    function draw() {
      const all = store.allCabs();
      const list = all.filter((c) => (place === "All" || c.from === place || c.to === place) && (!onlyMine || c.joined || c.isMine));
      root.innerHTML = `
        <header class="page-head">
          <div class="page-head-left"><h1 class="page-title">Share a Cab</h1><p class="page-desc">Find people going your way and split the fare. Trips here are samples.</p></div>
          <div class="page-actions"><button type="button" class="btn btn-primary" id="cb-post">Post a trip</button></div>
        </header>
        <div class="chip-row" style="margin-bottom:16px;">
          ${["All", ...D.cabPlaces.slice(1)].map((p) => `<button type="button" class="chip ${place === p ? "is-active" : ""}" aria-pressed="${place === p}" data-cb-place="${p}">${p}</button>`).join("")}
          <button type="button" class="chip ${onlyMine ? "is-active" : ""}" aria-pressed="${onlyMine}" id="cb-mine">My trips (${all.filter((c) => c.joined || c.isMine).length})</button>
        </div>
        ${list.length ? `<div class="sp-card-grid">${list.map(card).join("")}</div>` : `<div class="empty-state"><strong>No trips here yet.</strong><span class="text-sm">Post yours and let others join.</span></div>`}`;

      const redraw = () => ui.keepFocus(root, draw);
      const each = (attr, fn) => root.querySelectorAll(`[${attr}]`).forEach((b) => (b.onclick = () => fn(b.getAttribute(attr))));
      root.querySelector("#cb-post").onclick = openPost;
      root.querySelector("#cb-mine").onclick = () => ((onlyMine = !onlyMine), redraw());
      each("data-cb-place", (p) => ((place = p), redraw()));
      each("data-cb-join", (id) => (ui.toast(store.toggleCab(id) ? "You've joined this trip." : "You've left this trip."), redraw()));
      each("data-cb-del", (id) =>
        ui.confirmModal({ title: "Cancel this trip?", text: "It will be removed from the list.", action: "Cancel trip", onConfirm: () => (store.deleteCab(id), ui.toast("Trip cancelled."), draw()) })
      );
    }
    draw();
  }

  /* ---------- Contacts ---------- */
  function renderContacts(root) {
    let query = "";
    function draw() {
      const q = query.trim().toLowerCase();
      const list = D.contacts.filter((c) => `${c.name} ${c.group} ${c.note}`.toLowerCase().includes(q));
      const groups = [...new Set(list.map((c) => c.group))];
      root.innerHTML = `
        <header class="page-head">
          <div class="page-head-left"><h1 class="page-title">Important Contacts</h1><p class="page-desc">National helplines are real. Campus numbers are dummies until the real ones are added.</p></div>
        </header>
        <input type="search" class="input" id="ct-q" aria-label="Search contacts" placeholder="Search warden, doctor, Wi-Fi…" value="${esc(query)}" style="max-width:420px;margin-bottom:18px;" />
        ${
          groups.length
            ? `<div class="sp-card-grid-2">${groups
                .map(
                  (g) => `<section class="sp-card ${g === "Emergency" ? "is-emergency" : ""}"><div class="sp-card-head"><h2 class="sp-card-title">${esc(g)}</h2></div>${list
                    .filter((c) => c.group === g)
                    .map(
                      (c) => `<div class="sp-list-item" style="align-items:center;"><div><strong class="row-title">${esc(c.name)}</strong><span class="text-xs muted">${esc(c.note)}</span></div>
                        <div class="contact-act"><span class="mono text-sm">${esc(c.phone)}</span>${c.real ? `<a class="btn btn-sm btn-primary" href="tel:${c.phone.replace(/\D/g, "")}" aria-label="Call ${esc(c.name)}">Call</a>` : `<span class="sp-pill">Dummy</span>`}</div></div>`
                    )
                    .join("")}</section>`
                )
                .join("")}</div>`
            : `<div class="empty-state"><strong>No contact matches that.</strong></div>`
        }`;
      root.querySelector("#ct-q").oninput = (e) => {
        query = e.target.value;
        ui.keepFocus(root, draw);
      };
    }
    draw();
  }

  window.OneIIITG.views.cabs = renderCabs;
  window.OneIIITG.views.contacts = renderContacts;
})();
