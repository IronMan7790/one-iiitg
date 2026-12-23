/* =========================================================
   OneIIITG — Clubs & Students' Gymkhana Directory
   All 4 boards (Technical, Cultural, Sports, Welfare),
   search, follow toggles, and linked upcoming events.
   ========================================================= */

window.OneIIITG = window.OneIIITG || {};
window.OneIIITG.views = window.OneIIITG.views || {};

(function () {
  const D = window.OneIIITG.DATA;
  const store = window.OneIIITG.store;
  const ui = window.OneIIITG.ui;

  const BOARDS = ["All", "Technical", "Cultural", "Sports", "Welfare"];

  function renderClubs(root, params) {
    let activeBoard = params.get("board") || "All";
    let query = "";
    let onlyFollowing = false;

    function openClubModal(club) {
      const state = store.get();
      const isFollowing = state.followedClubs.includes(club.id);
      const clubEvents = D.events.filter((e) => e.clubId === club.id);

      ui.openModal({
        eyebrow: `${club.board} Board · Students' Gymkhana Council`,
        title: club.name,
        body: `
          <p style="font-size:0.95rem;line-height:1.6;">${ui.esc(club.desc)}</p>
          <div class="kv-list">
            <div class="kv-row">
              <span class="kv-key">Typical Meet</span>
              <span class="kv-val mono text-xs">${ui.esc(club.meet)}</span>
            </div>
            <div class="kv-row">
              <span class="kv-key">Coordinator</span>
              <span class="kv-val">${ui.esc(club.lead)}</span>
            </div>
          </div>
          <div style="border-top:1px solid var(--border);padding-top:12px;">
            <div class="mono-label" style="margin-bottom:8px;">Upcoming Events (${clubEvents.length})</div>
            ${
              clubEvents.length
                ? clubEvents
                    .map(
                      (ev) => `
                      <div style="padding:8px 10px;border:1px solid var(--border-subtle);background:var(--surface-subtle);margin-bottom:6px;">
                        <div class="mono text-xs" style="color:var(--accent);">${ui.esc(ui.formatDateShort(ev.date))} · ${ui.esc(ev.time)} · ${ui.esc(ev.venue)}</div>
                        <div style="font-weight:600;font-size:0.88rem;margin-top:2px;">${ui.esc(ev.title)}</div>
                      </div>
                    `
                    )
                    .join("")
                : `<div class="text-sm muted">No scheduled demo events yet—check the full Event Calendar.</div>`
            }
          </div>
        `,
        footer: `
          <button type="button" class="btn" id="club-follow-modal">${isFollowing ? "Following ✓" : "+ Follow Club"}</button>
          <a href="#/calendar" class="btn btn-primary" id="club-cal-link">View Calendar</a>
        `
      });

      document.getElementById("club-cal-link").onclick = () => ui.closeModal();
      document.getElementById("club-follow-modal").onclick = (e) => {
        const now = store.toggleFollowClub(club.id);
        e.currentTarget.textContent = now ? "Following ✓" : "+ Follow Club";
        ui.toast(now ? `Following ${club.name}` : `Unfollowed ${club.name}`);
        draw();
      };
    }

    function draw() {
      const state = store.get();
      const q = query.trim().toLowerCase();

      const filtered = D.clubs.filter((c) => {
        if (activeBoard !== "All" && c.board !== activeBoard) return false;
        if (onlyFollowing && !state.followedClubs.includes(c.id)) return false;
        if (q) {
          const hay = `${c.name} ${c.board} ${c.tagline} ${c.desc}`.toLowerCase();
          if (!hay.includes(q)) return false;
        }
        return true;
      });

      root.innerHTML = `
        <div class="container">
          <header class="page-head">
            <div class="page-head-left">
              <span class="mono-label">Student Portal / Gymkhana</span>
              <h1 class="page-title">Clubs & Student Societies</h1>
              <p class="page-desc">All four Students’ Gymkhana Council boards in one clean directory—follow clubs to track their workshops and auditions.</p>
            </div>
            <div class="page-actions">
              <a href="#/calendar" class="btn btn-primary">Event Calendar →</a>
            </div>
          </header>

          <div class="toolbar">
            <div class="toolbar-search">
              <input type="search" class="input" id="club-search" placeholder="Search clubs, interests (music, ML, robotics, debate)…" value="${ui.esc(query)}" />
            </div>
            <div class="chip-row">
              ${BOARDS.map((b) => {
                const count = b === "All" ? D.clubs.length : D.clubs.filter((c) => c.board === b).length;
                return `
                  <button type="button" class="chip ${activeBoard === b ? "is-active" : ""}" data-board="${b}">
                    ${b} <span class="chip-count">${count}</span>
                  </button>
                `;
              }).join("")}
              <button type="button" class="chip ${onlyFollowing ? "is-active" : ""}" id="toggle-following">
                Following (${state.followedClubs.length})
              </button>
            </div>
          </div>

          ${
            filtered.length
              ? `
                <div class="matrix matrix-3">
                  ${filtered
                    .map((c) => {
                      const isFollowing = state.followedClubs.includes(c.id);
                      const evCount = D.events.filter((e) => e.clubId === c.id).length;
                      return `
                        <article class="club-card" data-open-club="${ui.esc(c.id)}" role="button" tabindex="0">
                          <div>
                            <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
                              <span class="badge ${ui.badgeClassForCategory(c.board)}">${ui.esc(c.board)}</span>
                              ${evCount ? `<span class="mono-label">${evCount} event${evCount > 1 ? "s" : ""}</span>` : ""}
                            </div>
                            <h2 class="club-name">${ui.esc(c.name)}</h2>
                            <p class="club-desc">${ui.esc(c.tagline)}</p>
                          </div>
                          <div class="club-foot">
                            <span class="mono text-xs muted">${ui.esc(c.meet)}</span>
                            <button type="button" class="btn btn-xs ${isFollowing ? "is-active" : ""}" data-follow="${ui.esc(c.id)}">
                              ${isFollowing ? "Following" : "+ Follow"}
                            </button>
                          </div>
                        </article>
                      `;
                    })
                    .join("")}
                </div>
              `
              : `<div class="empty-state"><strong>No clubs match this filter.</strong><span class="text-sm">Try another board or clear search.</span></div>`
          }
        </div>
      `;

      const searchEl = root.querySelector("#club-search");
      searchEl.addEventListener("input", (e) => {
        query = e.target.value;
        const pos = e.target.selectionStart;
        draw();
        const next = root.querySelector("#club-search");
        if (next) {
          next.focus();
          next.setSelectionRange(pos, pos);
        }
      });

      root.querySelectorAll("[data-board]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeBoard = btn.getAttribute("data-board");
          draw();
        });
      });

      root.querySelector("#toggle-following").onclick = () => {
        onlyFollowing = !onlyFollowing;
        draw();
      };

      root.querySelectorAll("[data-follow]").forEach((btn) => {
        btn.addEventListener("click", (e) => {
          e.stopPropagation();
          const cid = btn.getAttribute("data-follow");
          const club = D.clubs.find((c) => c.id === cid);
          const now = store.toggleFollowClub(cid);
          ui.toast(now ? `Following ${club.name}` : `Unfollowed ${club.name}`);
          draw();
        });
      });

      root.querySelectorAll("[data-open-club]").forEach((card) => {
        const open = () => {
          const found = D.clubs.find((c) => c.id === card.getAttribute("data-open-club"));
          if (found) openClubModal(found);
        };
        card.addEventListener("click", open);
        card.addEventListener("keydown", (e) => {
          if (e.target === e.currentTarget && (e.key === "Enter" || e.key === " ")) {
            e.preventDefault();
            open();
          }
        });
      });
    }

    draw();
  }

  window.OneIIITG.views.clubs = renderClubs;
})();
