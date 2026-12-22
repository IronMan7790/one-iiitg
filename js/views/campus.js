/* =========================================================
   OneIIITG — Student Portal Home Feed & Campus Groups
   Views: portal (Home Feed), market (Buy & Sell),
          lostfound (Lost & Found), mess (Mess & Hostel Issues)
   ========================================================= */

window.OneIIITG = window.OneIIITG || {};
window.OneIIITG.views = window.OneIIITG.views || {};

(function () {
  const D = window.OneIIITG.DATA;
  const store = window.OneIIITG.store;
  const ui = window.OneIIITG.ui;

  const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const MENU_DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];

  function renderPortalHome(root) {
    const state = store.get();
    const p = state.profile;
    const todayKey = WEEKDAYS[new Date().getDay()];
    const todayMenu = D.messMenu.days[todayKey] || D.messMenu.days.Mon;

    const unreadCount = store.unreadCount();
    const unreadNotices = store.allNotices().filter((n) => !state.readNotices.includes(n.id)).slice(0, 4);
    const activeMarket = store.allMarketItems().filter((m) => !m.sold);
    const openLf = store.allLostFound().filter((x) => !x.resolved);
    const openIssues = store.allHostelIssues().filter((x) => x.status !== "Resolved");
    const externalInvites = store.allExternalEvents().slice(0, 3);
    const nextInternships = store.allInternships().slice(0, 3);

    // Overall attendance
    const attSum = D.courses.reduce(
      (acc, c) => {
        const a = state.attendance[c.code] || { attended: c.attended, total: c.total };
        return { attended: acc.attended + a.attended, total: acc.total + a.total };
      },
      { attended: 0, total: 0 }
    );
    const attPct = attSum.total ? Math.round((attSum.attended / attSum.total) * 100) : 100;

    // Today's classes from timetable (fallback to Mon on weekends)
    const scheduleDay = D.timetable.days.includes(todayKey) ? todayKey : null;
    const todayClasses = scheduleDay
      ? D.timetable.slots
          .map((s) => (s[scheduleDay] ? { time: s.time, ...s[scheduleDay] } : null))
          .filter(Boolean)
      : [];

    const firstName = (p.name || "Student").split(/\s+/)[0];

    root.innerHTML = `
      <div class="sp-greeting">
        <div>
          <h1>Welcome back, ${ui.esc(firstName)}</h1>
          <p>${ui.esc(p.rollNo)} · ${ui.esc(p.branch)} · ${ui.esc(p.semester)}</p>
        </div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;">
          <a href="#/market" class="btn btn-sm">+ Sell Item</a>
          <a href="#/lostfound" class="btn btn-sm">Report Lost/Found</a>
          <a href="#/notices" class="btn btn-sm btn-primary">Announcements (${unreadCount})</a>
        </div>
      </div>

      <!-- Quick KPI Strip -->
      <div class="sp-stat-row">
        <a href="#/academics?tab=attendance" class="sp-stat-card">
          <span class="sp-stat-label">Attendance</span>
          <span class="sp-stat-val" style="color:${attPct >= 75 ? "var(--ok)" : "var(--danger)"};">${attPct}%</span>
          <span class="sp-stat-sub">Est. CGPA ${store.currentCgpa().toFixed(2)}</span>
        </a>
        <a href="#/notices" class="sp-stat-card">
          <span class="sp-stat-label">Unread Announcements</span>
          <span class="sp-stat-val">${unreadCount}</span>
          <span class="sp-stat-sub">${state.bookmarkedNotices.length} saved notices</span>
        </a>
        <a href="#/market" class="sp-stat-card">
          <span class="sp-stat-label">Campus Groups</span>
          <span class="sp-stat-val">${activeMarket.length + openLf.length}</span>
          <span class="sp-stat-sub">${activeMarket.length} for sale · ${openLf.length} L&F open</span>
        </a>
        <a href="#/external" class="sp-stat-card">
          <span class="sp-stat-label">Opportunities & Invites</span>
          <span class="sp-stat-val">${store.allPlacements().length + store.allInternships().length + store.allExternalEvents().length}</span>
          <span class="sp-stat-sub">${store.allExternalEvents().length} IIT/IIM invites</span>
        </a>
      </div>

      <!-- Today's Mess Menu Strip -->
      <section class="sp-card" style="margin-bottom:18px;">
        <div class="sp-card-head">
          <span class="sp-card-title">🍽 Today's Mess Menu (${todayKey})</span>
          <a href="#/mess" class="inline-link text-xs">Full Week & Issues (${openIssues.length}) →</a>
        </div>
        <div class="sp-card-body">
          <div class="sp-meal-grid">
            ${["Breakfast", "Lunch", "Snacks", "Dinner"]
              .map(
                (m) => `
                <div style="padding:10px 12px;border:1px solid var(--sp-border);border-radius:var(--sp-radius);background:var(--sp-canvas);">
                  <div style="display:flex;justify-content:space-between;align-items:center;margin-bottom:4px;">
                    <strong style="font-size:0.8rem;">${m}</strong>
                    <span class="mono" style="font-size:0.65rem;color:var(--sp-muted);">${ui.esc(D.messMenu.timings[m])}</span>
                  </div>
                  <div style="font-size:0.78rem;color:var(--sp-ink-2);line-height:1.45;">${ui.esc(todayMenu[m])}</div>
                </div>
              `
              )
              .join("")}
          </div>
        </div>
      </section>

      <!-- Main Feed Split -->
      <div class="sp-feed-grid">
        <div style="display:flex;flex-direction:column;gap:18px;">
          <!-- Pinned / Unread Announcements -->
          <section class="sp-card">
            <div class="sp-card-head">
              <span class="sp-card-title">📢 Latest Announcements</span>
              <a href="#/notices" class="inline-link text-xs">View all →</a>
            </div>
            <div>
              ${
                unreadNotices.length
                  ? unreadNotices
                      .map(
                        (n) => `
                        <a href="#/notices?open=${encodeURIComponent(n.id)}" class="sp-list-item">
                          <div>
                            <div style="display:flex;align-items:center;gap:6px;margin-bottom:3px;">
                              <span class="sp-pill ${n.category === "Urgent" ? "sp-pill-red" : "sp-pill-blue"}">${ui.esc(n.category)}</span>
                              <span class="mono text-xs muted">${ui.esc(ui.formatDateShort(n.date))}</span>
                            </div>
                            <div style="font-size:0.87rem;font-weight:600;">${ui.esc(n.title)}</div>
                            <div class="text-xs muted">${ui.esc(n.source)}</div>
                          </div>
                        </a>
                      `
                      )
                      .join("")
                  : `<div class="sp-card-body text-sm muted">All caught up on announcements.</div>`
              }
            </div>
          </section>

          <!-- External IIT / IIM Invites Preview -->
          <section class="sp-card">
            <div class="sp-card-head">
              <span class="sp-card-title">🏆 IIT / IIM & External Invites</span>
              <a href="#/external" class="inline-link text-xs">Explore all →</a>
            </div>
            <div>
              ${externalInvites
                .map(
                  (ev) => `
                  <a href="#/external" class="sp-list-item" style="align-items:center;">
                    <div style="display:flex;align-items:center;gap:12px;min-width:0;">
                      ${ui.mediaThumbHtml({ image: ev.image, category: ev.category, title: ev.eventName })}
                      <div style="min-width:0;">
                        <div style="display:flex;align-items:center;gap:6px;margin-bottom:3px;flex-wrap:wrap;">
                          <span class="sp-pill sp-pill-purple">${ui.esc(ev.host)}</span>
                          <span class="sp-pill">${ui.esc(ev.category)}</span>
                        </div>
                        <div style="font-size:0.87rem;font-weight:600;">${ui.esc(ev.eventName)}</div>
                        <div class="text-xs muted">${ui.esc(ev.mode)} · Prize: ${ui.esc(ev.prize)} · Apply by ${ui.esc(ui.formatDateShort(ev.deadline))}</div>
                      </div>
                    </div>
                  </a>
                `
                )
                .join("")}
            </div>
          </section>

          <!-- Buy & Sell Quick Feed -->
          <section class="sp-card">
            <div class="sp-card-head">
              <span class="sp-card-title">🛒 Buy & Sell Highlights</span>
              <a href="#/market" class="inline-link text-xs">Marketplace →</a>
            </div>
            <div>
              ${activeMarket
                .slice(0, 3)
                .map(
                  (item) => `
                  <a href="#/market" class="sp-list-item" style="align-items:center;">
                    <div style="display:flex;align-items:center;gap:12px;min-width:0;">
                      ${ui.mediaThumbHtml({ image: item.image, category: item.category, title: item.title })}
                      <div style="min-width:0;">
                        <div style="font-size:0.87rem;font-weight:600;">${ui.esc(item.title)}</div>
                        <div class="text-xs muted">${ui.esc(item.category)} · ${ui.esc(item.condition)} · ${ui.esc(item.hostel)}</div>
                      </div>
                    </div>
                    <span class="mono" style="font-weight:700;font-size:0.9rem;">₹${Number(item.price).toLocaleString("en-IN")}</span>
                  </a>
                `
                )
                .join("")}
            </div>
          </section>
        </div>

        <!-- Right Column -->
        <div style="display:flex;flex-direction:column;gap:18px;">
          <!-- Today's Classes -->
          <section class="sp-card">
            <div class="sp-card-head">
              <span class="sp-card-title">📅 Today's Schedule (${todayKey})</span>
              <a href="#/academics?tab=timetable" class="inline-link text-xs">Timetable →</a>
            </div>
            <div>
              ${
                todayClasses.length
                  ? todayClasses
                      .map(
                        (cl) => `
                        <div class="sp-list-item">
                          <div>
                            <div class="mono text-xs" style="color:var(--sp-accent);font-weight:600;">${ui.esc(cl.time)}</div>
                            <div style="font-size:0.86rem;font-weight:600;margin-top:2px;">${ui.esc(cl.code)} · ${ui.esc(cl.name)}</div>
                          </div>
                          <span class="sp-pill">${ui.esc(cl.room)}</span>
                        </div>
                      `
                      )
                      .join("")
                  : `<div class="sp-card-body text-sm muted">No scheduled lectures today (${todayKey}). Great day for projects or clubs!</div>`
              }
            </div>
          </section>

          <!-- Internships Snapshot -->
          <section class="sp-card">
            <div class="sp-card-head">
              <span class="sp-card-title">💼 Latest Internships</span>
              <a href="#/internships" class="inline-link text-xs">All roles →</a>
            </div>
            <div>
              ${nextInternships
                .map(
                  (inItem) => `
                  <a href="#/internships" class="sp-list-item">
                    <div>
                      <div style="font-size:0.85rem;font-weight:600;">${ui.esc(inItem.role)}</div>
                      <div class="text-xs muted">${ui.esc(inItem.org)} · ${ui.esc(inItem.stipend)}</div>
                    </div>
                    <span class="sp-pill sp-pill-green">${ui.esc(inItem.type)}</span>
                  </a>
                `
                )
                .join("")}
            </div>
          </section>

          <!-- Open Lost & Found -->
          <section class="sp-card">
            <div class="sp-card-head">
              <span class="sp-card-title">🔍 Active Lost & Found</span>
              <a href="#/lostfound" class="inline-link text-xs">Open board →</a>
            </div>
            <div>
              ${
                openLf.length
                  ? openLf
                      .slice(0, 3)
                      .map(
                        (lf) => `
                        <a href="#/lostfound" class="sp-list-item" style="align-items:center;">
                          <div style="display:flex;align-items:center;gap:12px;min-width:0;">
                            ${ui.mediaThumbHtml({ image: lf.image, category: lf.kind, title: lf.title })}
                            <div style="min-width:0;">
                              <div style="display:flex;align-items:center;gap:6px;margin-bottom:2px;">
                                <span class="sp-pill ${lf.kind === "Lost" ? "sp-pill-red" : "sp-pill-green"}">${ui.esc(lf.kind)}</span>
                                <span class="text-xs muted">${ui.esc(lf.location)}</span>
                              </div>
                              <div style="font-size:0.84rem;font-weight:600;">${ui.esc(lf.title)}</div>
                            </div>
                          </div>
                        </a>
                      `
                      )
                      .join("")
                  : `<div class="sp-card-body text-sm muted">No open lost & found items right now.</div>`
              }
            </div>
          </section>
        </div>
      </div>
    `;
  }

  /* ---------------------------------------------------------
     BUY & SELL MARKETPLACE
     --------------------------------------------------------- */
  function renderMarket(root) {
    const CATS = ["All", "Cycle", "Books & Study", "Electronics", "Hostel Essentials", "Other"];
    let activeCat = "All";
    let query = "";
    let hideSold = false;

    function openPostModal() {
      const p = store.get().profile;
      let pickedImage = "";
      ui.openModal({
        eyebrow: "Buy & Sell · Campus Marketplace",
        title: "Post an Item for Sale",
        body: `
          <form id="mk-form" class="form-grid">
            ${ui.imagePickerHtml("mk-img")}
            <div class="field span-2">
              <label for="mk-title">Item Title</label>
              <input class="input" id="mk-title" placeholder="e.g., Firefox Cycle, Study Lamp, Drafter" required />
            </div>
            <div class="field">
              <label for="mk-cat">Category</label>
              <select class="select" id="mk-cat">
                ${CATS.filter((c) => c !== "All").map((c) => `<option value="${ui.esc(c)}">${ui.esc(c)}</option>`).join("")}
              </select>
            </div>
            <div class="field">
              <label for="mk-price">Price (₹)</label>
              <input class="input mono" type="number" min="0" id="mk-price" placeholder="1200" required />
            </div>
            <div class="field">
              <label for="mk-cond">Condition</label>
              <select class="select" id="mk-cond">
                <option>Like New</option>
                <option selected>Good</option>
                <option>Used</option>
              </select>
            </div>
            <div class="field">
              <label for="mk-hostel">Pickup Location / Hostel</label>
              <input class="input" id="mk-hostel" value="${ui.esc(p.hostel)}" />
            </div>
            <div class="field span-2">
              <label for="mk-contact">Contact (Email / Phone)</label>
              <input class="input" id="mk-contact" value="${ui.esc(p.email)}" />
            </div>
            <div class="field span-2">
              <label for="mk-desc">Details</label>
              <textarea class="textarea" id="mk-desc" placeholder="Age, accessories included, negotiable?"></textarea>
            </div>
          </form>
        `,
        footer: `
          <button type="button" class="btn" id="mk-cancel">Cancel</button>
          <button type="button" class="btn btn-primary" id="mk-submit">Post Listing</button>
        `
      });

      ui.bindImagePicker("mk-img", (src) => {
        pickedImage = src;
      });
      document.getElementById("mk-cancel").onclick = ui.closeModal;
      document.getElementById("mk-submit").onclick = () => {
        const title = document.getElementById("mk-title").value.trim();
        const price = Number(document.getElementById("mk-price").value);
        if (!title || isNaN(price)) {
          ui.toast("Enter a valid item title and price.");
          return;
        }
        store.addMarketItem({
          title,
          category: document.getElementById("mk-cat").value,
          price: Math.max(0, price),
          condition: document.getElementById("mk-cond").value,
          hostel: document.getElementById("mk-hostel").value.trim() || "Campus",
          seller: p.name,
          contact: document.getElementById("mk-contact").value.trim() || p.email,
          image: pickedImage,
          desc: document.getElementById("mk-desc").value.trim() || "Posted on OneIIITG Buy & Sell."
        });
        ui.closeModal();
        ui.toast("Listing posted locally.");
        draw();
      };
    }

    function draw() {
      const items = store.allMarketItems();
      const q = query.trim().toLowerCase();
      const filtered = items.filter((item) => {
        if (activeCat !== "All" && item.category !== activeCat) return false;
        if (hideSold && item.sold) return false;
        if (q && !`${item.title} ${item.category} ${item.desc} ${item.seller} ${item.hostel}`.toLowerCase().includes(q)) return false;
        return true;
      });

      root.innerHTML = `
        <header class="page-head">
          <div class="page-head-left">
            <span class="mono-label">Campus Groups / Buy & Sell</span>
            <h1 class="page-title">Buy & Sell Marketplace</h1>
            <p class="page-desc">Cycles, books, coolers, electronics & hostel essentials—searchable and marked Available or Sold so nothing gets buried in WhatsApp.</p>
          </div>
          <div class="page-actions">
            <button type="button" class="btn btn-primary" id="mk-post-btn">+ Post Item</button>
          </div>
        </header>

        <div class="toolbar">
          <div class="toolbar-search">
            <input type="search" class="input" id="mk-search" placeholder="Search cycle, calculator, CLRS, cooler…" value="${ui.esc(query)}" />
          </div>
          <div class="chip-row">
            <button type="button" class="chip ${hideSold ? "is-active" : ""}" id="mk-hide-sold">Hide Sold</button>
          </div>
        </div>

        <div class="chip-row" style="margin-bottom:14px;">
          ${CATS.map((cat) => {
            const count = cat === "All" ? items.length : items.filter((i) => i.category === cat).length;
            return `<button type="button" class="chip ${activeCat === cat ? "is-active" : ""}" data-mk-cat="${ui.esc(cat)}">${ui.esc(cat)} <span class="chip-count">${count}</span></button>`;
          }).join("")}
        </div>

        ${
          filtered.length
            ? `
              <div class="sp-card-grid">
                ${filtered
                  .map(
                    (item) => `
                    <article class="sp-item-card ${item.sold ? "is-sold" : ""}">
                      ${ui.mediaCardHtml({ image: item.image, category: item.category, title: item.title, tag: item.category })}
                      <div class="sp-item-top">
                        <span class="sp-pill ${item.sold ? "sp-pill-red" : "sp-pill-green"}">${item.sold ? "Sold" : "Available"}</span>
                        <span class="sp-pill">${ui.esc(item.category)}</span>
                      </div>
                      <div class="sp-price">₹${Number(item.price).toLocaleString("en-IN")}</div>
                      <h2 class="sp-item-title">${ui.esc(item.title)}</h2>
                      <p class="sp-item-desc">${ui.esc(item.desc)}</p>
                      <div class="sp-item-meta">
                        <span>Condition: <strong>${ui.esc(item.condition)}</strong></span>
                        <span>${ui.esc(item.hostel)}</span>
                        <span>${ui.esc(ui.formatDateShort(item.date))}</span>
                      </div>
                      <div class="sp-item-foot">
                        <button type="button" class="btn btn-xs" data-mk-contact="${ui.esc(item.seller + " — " + item.contact)}">Contact Seller</button>
                        <div style="display:flex;gap:4px;">
                          <button type="button" class="btn btn-xs" data-mk-sold="${ui.esc(item.id)}">${item.sold ? "Reopen" : "Mark Sold"}</button>
                          ${item.isMine ? `<button type="button" class="btn btn-xs btn-danger" data-mk-del="${ui.esc(item.id)}">Del</button>` : ""}
                        </div>
                      </div>
                    </article>
                  `
                  )
                  .join("")}
              </div>
            `
            : `<div class="empty-state"><strong>No marketplace items match.</strong><span class="text-sm">Try clearing filters or post a new listing.</span></div>`
        }
      `;

      const s = root.querySelector("#mk-search");
      s.addEventListener("input", (e) => {
        query = e.target.value;
        const pos = e.target.selectionStart;
        draw();
        const next = root.querySelector("#mk-search");
        if (next) {
          next.focus();
          next.setSelectionRange(pos, pos);
        }
      });

      root.querySelector("#mk-post-btn").onclick = openPostModal;
      root.querySelector("#mk-hide-sold").onclick = () => {
        hideSold = !hideSold;
        draw();
      };
      root.querySelectorAll("[data-mk-cat]").forEach((b) => {
        b.onclick = () => {
          activeCat = b.getAttribute("data-mk-cat");
          draw();
        };
      });
      root.querySelectorAll("[data-mk-contact]").forEach((b) => {
        b.onclick = () => ui.toast(b.getAttribute("data-mk-contact"));
      });
      root.querySelectorAll("[data-mk-sold]").forEach((b) => {
        b.onclick = () => {
          const sold = store.toggleMarketSold(b.getAttribute("data-mk-sold"));
          ui.toast(sold ? "Marked as Sold." : "Listing reopened.");
          draw();
        };
      });
      root.querySelectorAll("[data-mk-del]").forEach((b) => {
        b.onclick = () => {
          store.deleteMarketItem(b.getAttribute("data-mk-del"));
          ui.toast("Listing deleted.");
          draw();
        };
      });
      ui.bindMediaZoom(root);
    }

    draw();
  }

  /* ---------------------------------------------------------
     LOST & FOUND
     --------------------------------------------------------- */
  function renderLostFound(root) {
    let filterKind = "All";
    let query = "";

    function openReportModal() {
      const p = store.get().profile;
      let pickedImage = "";
      ui.openModal({
        eyebrow: "Campus Groups / Lost & Found",
        title: "Report a Lost or Found Item",
        body: `
          <form class="form-grid">
            ${ui.imagePickerHtml("lf-img")}
            <div class="field">
              <label for="lf-kind">Type</label>
              <select class="select" id="lf-kind">
                <option value="Lost">Lost</option>
                <option value="Found">Found</option>
              </select>
            </div>
            <div class="field">
              <label for="lf-loc">Location</label>
              <input class="input" id="lf-loc" placeholder="e.g., LT-1, Mess Hall, Library" required />
            </div>
            <div class="field span-2">
              <label for="lf-title">Item Name</label>
              <input class="input" id="lf-title" placeholder="e.g., Blue Hydroflask, Room Key, ID Card" required />
            </div>
            <div class="field span-2">
              <label for="lf-contact">How to reach you / Handover desk</label>
              <input class="input" id="lf-contact" value="${ui.esc(p.email)}" />
            </div>
            <div class="field span-2">
              <label for="lf-desc">Identifying Details</label>
              <textarea class="textarea" id="lf-desc" placeholder="Color, stickers, approximate time…"></textarea>
            </div>
          </form>
        `,
        footer: `
          <button type="button" class="btn" id="lf-cancel">Cancel</button>
          <button type="button" class="btn btn-primary" id="lf-submit">Post Report</button>
        `
      });

      ui.bindImagePicker("lf-img", (src) => {
        pickedImage = src;
      });
      document.getElementById("lf-cancel").onclick = ui.closeModal;
      document.getElementById("lf-submit").onclick = () => {
        const title = document.getElementById("lf-title").value.trim();
        if (!title) {
          ui.toast("Enter the item name.");
          return;
        }
        store.addLostFound({
          kind: document.getElementById("lf-kind").value,
          title,
          location: document.getElementById("lf-loc").value.trim() || "Campus",
          reporter: p.name,
          contact: document.getElementById("lf-contact").value.trim() || p.email,
          image: pickedImage,
          desc: document.getElementById("lf-desc").value.trim() || "Posted via OneIIITG Lost & Found."
        });
        ui.closeModal();
        ui.toast("Report posted locally.");
        draw();
      };
    }

    function draw() {
      const items = store.allLostFound();
      const q = query.trim().toLowerCase();
      const filtered = items.filter((item) => {
        if (filterKind === "Lost" && item.kind !== "Lost") return false;
        if (filterKind === "Found" && item.kind !== "Found") return false;
        if (filterKind === "Open" && item.resolved) return false;
        if (filterKind === "Returned" && !item.resolved) return false;
        if (q && !`${item.title} ${item.location} ${item.desc} ${item.reporter}`.toLowerCase().includes(q)) return false;
        return true;
      });

      root.innerHTML = `
        <header class="page-head">
          <div class="page-head-left">
            <span class="mono-label">Campus Groups / Lost & Found</span>
            <h1 class="page-title">Lost & Found</h1>
            <p class="page-desc">Track missing ID cards, earphones, bottles, and notebooks by campus location—no scrolling through hundreds of chat replies.</p>
          </div>
          <div class="page-actions">
            <button type="button" class="btn btn-primary" id="lf-report-btn">+ Report Item</button>
          </div>
        </header>

        <div class="toolbar">
          <div class="toolbar-search">
            <input type="search" class="input" id="lf-search" placeholder="Search item, LT-1, Library, Mess…" value="${ui.esc(query)}" />
          </div>
          <div class="chip-row">
            ${["All", "Open", "Lost", "Found", "Returned"]
              .map((k) => `<button type="button" class="chip ${filterKind === k ? "is-active" : ""}" data-lf-k="${k}">${k}</button>`)
              .join("")}
          </div>
        </div>

        ${
          filtered.length
            ? `
              <div class="sp-card-grid-2">
                ${filtered
                  .map(
                    (item) => `
                    <article class="sp-item-card ${item.resolved ? "is-sold" : ""}">
                      ${ui.mediaCardHtml({ image: item.image, category: item.kind, title: item.title, tag: item.kind + " · " + item.location })}
                      <div class="sp-item-top">
                        <div style="display:flex;gap:6px;">
                          <span class="sp-pill ${item.kind === "Lost" ? "sp-pill-red" : "sp-pill-green"}">${ui.esc(item.kind)}</span>
                          ${item.resolved ? `<span class="sp-pill sp-pill-blue">Returned / Resolved</span>` : ""}
                        </div>
                        <span class="mono text-xs muted">${ui.esc(ui.formatDateShort(item.date))}</span>
                      </div>
                      <h2 class="sp-item-title">${ui.esc(item.title)}</h2>
                      <p class="sp-item-desc">${ui.esc(item.desc)}</p>
                      <div class="sp-item-meta">
                        <span>📍 <strong>${ui.esc(item.location)}</strong></span>
                        <span>By ${ui.esc(item.reporter)}</span>
                      </div>
                      <div class="sp-item-foot">
                        <button type="button" class="btn btn-xs" data-lf-contact="${ui.esc(item.contact)}">Contact Info</button>
                        <div style="display:flex;gap:4px;">
                          <button type="button" class="btn btn-xs" data-lf-res="${ui.esc(item.id)}">${item.resolved ? "Reopen" : "Mark Returned"}</button>
                          ${item.isMine ? `<button type="button" class="btn btn-xs btn-danger" data-lf-del="${ui.esc(item.id)}">Del</button>` : ""}
                        </div>
                      </div>
                    </article>
                  `
                  )
                  .join("")}
              </div>
            `
            : `<div class="empty-state"><strong>No Lost & Found items match.</strong></div>`
        }
      `;

      const s = root.querySelector("#lf-search");
      s.addEventListener("input", (e) => {
        query = e.target.value;
        const pos = e.target.selectionStart;
        draw();
        const next = root.querySelector("#lf-search");
        if (next) {
          next.focus();
          next.setSelectionRange(pos, pos);
        }
      });

      root.querySelector("#lf-report-btn").onclick = openReportModal;
      root.querySelectorAll("[data-lf-k]").forEach((b) => {
        b.onclick = () => {
          filterKind = b.getAttribute("data-lf-k");
          draw();
        };
      });
      root.querySelectorAll("[data-lf-contact]").forEach((b) => {
        b.onclick = () => ui.toast("Contact: " + b.getAttribute("data-lf-contact"));
      });
      root.querySelectorAll("[data-lf-res]").forEach((b) => {
        b.onclick = () => {
          const done = store.toggleLfResolved(b.getAttribute("data-lf-res"));
          ui.toast(done ? "Marked as Returned / Resolved." : "Item reopened.");
          draw();
        };
      });
      root.querySelectorAll("[data-lf-del]").forEach((b) => {
        b.onclick = () => {
          store.deleteLfItem(b.getAttribute("data-lf-del"));
          ui.toast("Report deleted.");
          draw();
        };
      });
      ui.bindMediaZoom(root);
    }

    draw();
  }

  /* ---------------------------------------------------------
     MESS MENU & HOSTEL ISSUE TRACKER
     --------------------------------------------------------- */
  function renderMess(root) {
    const todayKey = WEEKDAYS[new Date().getDay()];
    let selectedDay = MENU_DAYS.includes(todayKey) ? todayKey : "Mon";
    let issueFilter = "All";

    function openIssueModal() {
      const p = store.get().profile;
      ui.openModal({
        eyebrow: "Mess & Hostel Support",
        title: "Report a Hostel or Mess Issue",
        body: `
          <form class="form-grid">
            <div class="field span-2">
              <label for="hi-title">Short Summary</label>
              <input class="input" id="hi-title" placeholder="e.g., LAN port dead in Room 214, Cold food at dinner" required />
            </div>
            <div class="field">
              <label for="hi-cat">Category</label>
              <select class="select" id="hi-cat">
                <option>Wi-Fi / LAN</option>
                <option>Mess</option>
                <option>Maintenance</option>
                <option>Electrical</option>
                <option>Cleanliness</option>
              </select>
            </div>
            <div class="field">
              <label for="hi-loc">Hostel / Block / Room</label>
              <input class="input" id="hi-loc" value="${ui.esc(p.hostel)}" />
            </div>
            <div class="field span-2">
              <label for="hi-desc">Details</label>
              <textarea class="textarea" id="hi-desc" placeholder="Describe the issue clearly so wardens or the mess committee can act fast."></textarea>
            </div>
          </form>
        `,
        footer: `
          <button type="button" class="btn" id="hi-cancel">Cancel</button>
          <button type="button" class="btn btn-primary" id="hi-submit">Submit Issue</button>
        `
      });

      document.getElementById("hi-cancel").onclick = ui.closeModal;
      document.getElementById("hi-submit").onclick = () => {
        const title = document.getElementById("hi-title").value.trim();
        if (!title) {
          ui.toast("Enter a short issue summary.");
          return;
        }
        store.addHostelIssue({
          title,
          category: document.getElementById("hi-cat").value,
          location: document.getElementById("hi-loc").value.trim() || "Hostel",
          reporter: p.name,
          desc: document.getElementById("hi-desc").value.trim() || "Submitted via OneIIITG Hostel tracker."
        });
        ui.closeModal();
        ui.toast("Issue submitted locally.");
        draw();
      };
    }

    function draw() {
      const menu = D.messMenu.days[selectedDay];
      const issues = store.allHostelIssues();
      const filteredIssues = issues.filter((i) => {
        if (issueFilter === "All") return true;
        if (issueFilter === "Open") return i.status !== "Resolved";
        if (issueFilter === "Resolved") return i.status === "Resolved";
        return i.category === issueFilter;
      });

      root.innerHTML = `
        <header class="page-head">
          <div class="page-head-left">
            <span class="mono-label">Campus Groups / Mess & Hostel</span>
            <h1 class="page-title">Mess Menu & Hostel Issues</h1>
            <p class="page-desc">Daily Breakfast/Lunch/Snacks/Dinner schedule plus a shared maintenance & mess feedback board with upvotes.</p>
          </div>
          <div class="page-actions">
            <button type="button" class="btn btn-primary" id="hi-add-btn">+ Report Issue</button>
          </div>
        </header>

        <!-- Weekly Mess Menu -->
        <section class="section" style="margin-top:0;">
          <div class="section-bar">
            <h2 class="section-title">Weekly Mess Menu (Demo)</h2>
            <div class="chip-row">
              ${MENU_DAYS.map(
                (d) => `<button type="button" class="chip ${selectedDay === d ? "is-active" : ""}" data-mday="${d}">${d}${d === todayKey ? " *" : ""}</button>`
              ).join("")}
            </div>
          </div>
          <div class="sp-meal-grid">
            ${["Breakfast", "Lunch", "Snacks", "Dinner"]
              .map(
                (m) => `
                <article class="sp-meal-card">
                  <div style="display:flex;justify-content:space-between;align-items:center;">
                    <span class="sp-meal-name">${m}</span>
                    <span class="sp-meal-time">${ui.esc(D.messMenu.timings[m])}</span>
                  </div>
                  <p class="sp-meal-items">${ui.esc(menu[m])}</p>
                </article>
              `
              )
              .join("")}
          </div>
        </section>

        <!-- Hostel & Mess Issues -->
        <section class="section">
          <div class="section-bar">
            <h2 class="section-title">Hostel & Mess Issue Tracker</h2>
            <div class="chip-row">
              ${["All", "Open", "Wi-Fi / LAN", "Mess", "Maintenance", "Resolved"]
                .map((f) => `<button type="button" class="chip ${issueFilter === f ? "is-active" : ""}" data-if="${ui.esc(f)}">${ui.esc(f)}</button>`)
                .join("")}
            </div>
          </div>

          <div class="sp-card">
            ${
              filteredIssues.length
                ? filteredIssues
                    .map((item) => {
                      const statusCls =
                        item.status === "Resolved"
                          ? "sp-pill-green"
                          : item.status === "In Progress"
                          ? "sp-pill-amber"
                          : "sp-pill-red";
                      return `
                        <div class="sp-list-item" style="align-items:center;flex-wrap:wrap;">
                          <div style="flex:1;min-width:240px;">
                            <div style="display:flex;align-items:center;gap:6px;flex-wrap:wrap;margin-bottom:4px;">
                              <span class="sp-pill ${statusCls}">${ui.esc(item.status)}</span>
                              <span class="sp-pill">${ui.esc(item.category)}</span>
                              <span class="text-xs muted">${ui.esc(item.location)} · ${ui.esc(ui.formatDateShort(item.date))}</span>
                            </div>
                            <div style="font-size:0.92rem;font-weight:600;">${ui.esc(item.title)}</div>
                            <div class="text-xs muted" style="margin-top:2px;">${ui.esc(item.desc)}</div>
                          </div>
                          <div style="display:flex;align-items:center;gap:6px;">
                            <button type="button" class="btn btn-xs ${item.upvoted ? "is-active" : ""}" data-hi-up="${ui.esc(item.id)}">
                              ▲ ${item.votes}
                            </button>
                            <button type="button" class="btn btn-xs" data-hi-res="${ui.esc(item.id)}">
                              ${item.status === "Resolved" ? "Reopen" : "Resolve"}
                            </button>
                          </div>
                        </div>
                      `;
                    })
                    .join("")
                : `<div class="sp-card-body text-sm muted">No issues in this category.</div>`
            }
          </div>
        </section>
      `;

      root.querySelector("#hi-add-btn").onclick = openIssueModal;
      root.querySelectorAll("[data-mday]").forEach((b) => {
        b.onclick = () => {
          selectedDay = b.getAttribute("data-mday");
          draw();
        };
      });
      root.querySelectorAll("[data-if]").forEach((b) => {
        b.onclick = () => {
          issueFilter = b.getAttribute("data-if");
          draw();
        };
      });
      root.querySelectorAll("[data-hi-up]").forEach((b) => {
        b.onclick = () => {
          store.toggleIssueUpvote(b.getAttribute("data-hi-up"));
          draw();
        };
      });
      root.querySelectorAll("[data-hi-res]").forEach((b) => {
        b.onclick = () => {
          store.toggleIssueResolved(b.getAttribute("data-hi-res"));
          ui.toast("Issue status updated.");
          draw();
        };
      });
    }

    draw();
  }

  window.OneIIITG.views.portal = renderPortalHome;
  window.OneIIITG.views.market = renderMarket;
  window.OneIIITG.views.lostfound = renderLostFound;
  window.OneIIITG.views.mess = renderMess;
})();
