/* =========================================================
   OneIIITG — Unified Notices & Circulars Board
   Search, category filter, unread/bookmarked toggles,
   reader modal, and local demo notice posting.
   ========================================================= */

window.OneIIITG = window.OneIIITG || {};
window.OneIIITG.views = window.OneIIITG.views || {};

(function () {
  const store = window.OneIIITG.store;
  const ui = window.OneIIITG.ui;

  const CATEGORIES = ["All", "Urgent", "Academic", "Exam", "Gymkhana", "Hostel & Mess", "Placement"];

  function renderNotices(root, params) {
    let activeCat = "All";
    let query = "";
    let onlyUnread = false;
    let onlySaved = false;

    function openNoticeModal(notice) {
      store.markNoticeRead(notice.id);
      const saved = store.get().bookmarkedNotices.includes(notice.id);
      ui.openModal({
        eyebrow: `${notice.category} · ${notice.source} · ${ui.formatDateFull(notice.date)}`,
        title: notice.title,
        body: `
          <p style="font-size:0.96rem;line-height:1.65;">${ui.esc(notice.body)}</p>
          ${
            notice.attachments && notice.attachments.length
              ? `
                <div style="border-top:1px solid var(--border);padding-top:12px;">
                  <div class="mono-label" style="margin-bottom:8px;">Attachments (sample files)</div>
                  <div class="chip-row">
                    ${notice.attachments
                      .map((file) => `<button type="button" class="btn btn-xs" data-file="${ui.esc(file)}">↓ ${ui.esc(file)}</button>`)
                      .join("")}
                  </div>
                </div>
              `
              : ""
          }
        `,
        footer: `
          <button type="button" class="btn" id="modal-bm-btn">${saved ? "★ Bookmarked" : "☆ Bookmark"}</button>
          <button type="button" class="btn btn-primary" id="modal-ok-btn">Close</button>
        `
      });

      document.querySelectorAll("#modal-body [data-file]").forEach((b) => {
        b.onclick = () =>
          ui.download(b.getAttribute("data-file").replace(/\.\w+$/, ".txt"), `SAMPLE FILE\n\n${notice.title}\n${notice.source}, ${ui.formatDateFull(notice.date)}\n\n${notice.body}\n`);
      });
      document.getElementById("modal-bm-btn").onclick = (e) => {
        const isNowSaved = store.toggleBookmark(notice.id);
        e.currentTarget.textContent = isNowSaved ? "★ Bookmarked" : "☆ Bookmark";
        draw();
      };
      document.getElementById("modal-ok-btn").onclick = () => {
        ui.closeModal();
        draw();
      };
      draw();
    }

    function openPostModal() {
      const todayIso = window.OneIIITG.plan.todayIso();
      ui.openModal({
        eyebrow: "Demo Admin / Club Action",
        title: "Post a Demo Notice",
        body: `
          <p class="text-sm muted">This stays purely in your browser's local storage so you can preview how Gymkhana & Academic circulars publish.</p>
          <form id="post-notice-form" class="form-grid">
            <div class="field span-2">
              <label for="pn-title">Headline</label>
              <input class="input" id="pn-title" placeholder="e.g., Programming Club Session Moved to LT-2" required />
            </div>
            <div class="field">
              <label for="pn-cat">Category</label>
              <select class="select" id="pn-cat">
                ${CATEGORIES.filter((c) => c !== "All")
                  .map((c) => `<option value="${ui.esc(c)}">${ui.esc(c)}</option>`)
                  .join("")}
              </select>
            </div>
            <div class="field">
              <label for="pn-source">Issuing Body</label>
              <input class="input" id="pn-source" placeholder="e.g., Technical Board" value="Students' Gymkhana Council" />
            </div>
            <div class="field span-2">
              <label for="pn-body">Notice Body</label>
              <textarea class="textarea" id="pn-body" placeholder="Write the announcement details…"></textarea>
            </div>
            <div class="field span-2" style="flex-direction:row;align-items:center;gap:8px;">
              <input type="checkbox" id="pn-pin" />
              <label for="pn-pin" style="text-transform:none;letter-spacing:0;font-family:var(--font-sans);font-size:0.86rem;color:var(--ink);">Pin to top of board</label>
            </div>
          </form>
        `,
        footer: `
          <button type="button" class="btn" id="pn-cancel">Cancel</button>
          <button type="button" class="btn btn-primary" id="pn-submit">Publish Locally</button>
        `
      });

      document.getElementById("pn-cancel").onclick = ui.closeModal;
      document.getElementById("pn-submit").onclick = () => {
        const title = document.getElementById("pn-title").value.trim();
        if (!title) {
          ui.toast("Please enter a notice headline.");
          return;
        }
        const ok = store.addCustomNotice({
          title,
          category: document.getElementById("pn-cat").value,
          source: document.getElementById("pn-source").value.trim() || "Campus Notice",
          body: document.getElementById("pn-body").value.trim() || "Published via OneIIITG local demo composer.",
          date: todayIso,
          pinned: document.getElementById("pn-pin").checked
        });
        if (!ok) return;
        ui.closeModal();
        ui.toast("Demo notice published.");
        draw();
      };
    }

    function draw() {
      const state = store.get();
      const all = store.allNotices();
      const q = query.trim().toLowerCase();

      const filtered = all.filter((n) => {
        if (activeCat !== "All" && n.category !== activeCat) return false;
        if (onlyUnread && state.readNotices.includes(n.id)) return false;
        if (onlySaved && !state.bookmarkedNotices.includes(n.id)) return false;
        if (q) {
          const hay = `${n.title} ${n.source} ${n.category} ${n.body}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      const unreadCount = store.unreadCount();

      root.innerHTML = `
        <div class="container">
          <header class="page-head">
            <div class="page-head-left">
              <span class="mono-label">Student Portal / Circulars</span>
              <h1 class="page-title">Notices & Announcements</h1>
              <p class="page-desc">Every academic, exam, hostel/mess, Gymkhana, and placement notice in one searchable index—no more missing circulars buried in emails or old PDFs.</p>
            </div>
            <div class="page-actions">
              <button type="button" class="btn" id="mark-all-read" ${unreadCount === 0 ? "disabled" : ""}>Mark all read (${unreadCount})</button>
              <button type="button" class="btn btn-primary" id="post-notice-btn">+ Post Demo Notice</button>
            </div>
          </header>

          <div class="toolbar">
            <div class="toolbar-search">
              <input type="search" class="input" id="notice-search" placeholder="Search notices, departments, keywords…" value="${ui.esc(query)}" />
            </div>
            <div class="chip-row">
              <button type="button" class="chip ${onlyUnread ? "is-active" : ""}" id="toggle-unread">Unread (${unreadCount})</button>
              <button type="button" class="chip ${onlySaved ? "is-active" : ""}" id="toggle-saved">Saved (${state.bookmarkedNotices.length})</button>
            </div>
          </div>

          <div class="chip-row" style="margin-bottom:14px;">
            ${CATEGORIES.map((cat) => {
              const count = cat === "All" ? all.length : all.filter((n) => n.category === cat).length;
              return `
                <button type="button" class="chip ${activeCat === cat ? "is-active" : ""}" data-cat="${ui.esc(cat)}">
                  ${ui.esc(cat)} <span class="chip-count">${count}</span>
                </button>
              `;
            }).join("")}
          </div>

          ${
            filtered.length
              ? `
                <div class="notice-list">
                  ${filtered
                    .map((n) => {
                      const isUnread = !state.readNotices.includes(n.id);
                      const isSaved = state.bookmarkedNotices.includes(n.id);
                      return `
                        <div class="notice-row ${isUnread ? "is-unread" : ""}" data-open-notice="${ui.esc(n.id)}" role="button" tabindex="0">
                          <span class="mono text-xs muted">${ui.esc(ui.formatDateShort(n.date))}</span>
                          <span class="notice-cat-cell"><span class="badge ${ui.badgeClassForCategory(n.category)}">${ui.esc(n.category)}</span></span>
                          <div>
                            <div class="notice-title">${n.pinned ? "◆ " : ""}${ui.esc(n.title)}</div>
                            <div class="notice-meta">${ui.esc(n.source)}${isUnread ? " · Unread" : ""}</div>
                          </div>
                          <div class="notice-actions">
                            <button type="button" class="star-btn ${isSaved ? "is-active" : ""}" data-bm="${ui.esc(n.id)}" aria-label="${isSaved ? "Remove bookmark" : "Bookmark notice"}" title="Bookmark">
                              ${isSaved ? "★" : "☆"}
                            </button>
                          </div>
                        </div>
                      `;
                    })
                    .join("")}
                </div>
              `
              : `<div class="empty-state"><strong>No notices match your current filters.</strong><span class="text-sm">Try clearing search or switching back to "All".</span></div>`
          }
        </div>
      `;

      const searchEl = root.querySelector("#notice-search");
      searchEl.addEventListener("input", (e) => {
        query = e.target.value;
        const pos = e.target.selectionStart;
        draw();
        const next = root.querySelector("#notice-search");
        if (next) {
          next.focus();
          next.setSelectionRange(pos, pos);
        }
      });

      root.querySelector("#toggle-unread").onclick = () => {
        onlyUnread = !onlyUnread;
        draw();
      };
      root.querySelector("#toggle-saved").onclick = () => {
        onlySaved = !onlySaved;
        draw();
      };
      root.querySelector("#mark-all-read").onclick = () => {
        store.markAllNoticesRead();
        ui.toast("All notices marked as read.");
        draw();
      };
      root.querySelector("#post-notice-btn").onclick = openPostModal;

      root.querySelectorAll("[data-cat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCat = btn.getAttribute("data-cat");
          draw();
        });
      });

      root.querySelectorAll("[data-bm]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const saved = store.toggleBookmark(btn.getAttribute("data-bm"));
          ui.toast(saved ? "Notice saved." : "Removed from saved.");
          ui.keepFocus(root, draw);
        });
      });

      root.querySelectorAll("[data-open-notice]").forEach((row) => {
        const open = () => {
          const found = store.allNotices().find((n) => n.id === row.getAttribute("data-open-notice"));
          if (found) openNoticeModal(found);
        };
        row.addEventListener("click", open);
        row.addEventListener("keydown", (e) => {
          if (e.target === row && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            open();
          }
        });
      });
    }

    draw();

    const openId = params.get("open");
    if (openId) {
      const target = store.allNotices().find((n) => n.id === openId);
      if (target) openNoticeModal(target);
    }
  }

  window.OneIIITG.views.notices = renderNotices;
})();
