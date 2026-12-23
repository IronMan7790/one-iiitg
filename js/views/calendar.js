/* =========================================================
   OneIIITG — Campus Event Calendar (CEMS-style)
   Monthly grid + Agenda view, category filters, date panel,
   and persistent RSVP toggles.
   ========================================================= */

window.OneIIITG = window.OneIIITG || {};
window.OneIIITG.views = window.OneIIITG.views || {};

(function () {
  const D = window.OneIIITG.DATA;
  const store = window.OneIIITG.store;
  const ui = window.OneIIITG.ui;
  const plan = window.OneIIITG.plan;

  const CATS = ["All", "Fest", "Technical", "Cultural", "Sports", "Welfare", "Academic", "Exam"];

  function isoOf(y, m, d) {
    return `${y}-${String(m + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
  }

  function renderCalendar(root) {
    const today = new Date();
    const todayIso = isoOf(today.getFullYear(), today.getMonth(), today.getDate());

    let viewYear = today.getFullYear();
    let viewMonth = today.getMonth();
    let selectedIso = todayIso;
    let mode = "month"; // "month" | "agenda"
    let activeCat = "All";
    let onlyRsvp = false;

    function getFilteredEvents() {
      const state = store.get();
      return [...D.events]
        .filter((e) => {
          if (activeCat !== "All" && e.category !== activeCat) return false;
          if (onlyRsvp && !state.rsvps.includes(e.id)) return false;
          if (mode === "agenda" && e.date < todayIso) return false;
          return true;
        })
        .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
    }

    function renderEventCard(ev) {
      const state = store.get();
      const going = state.rsvps.includes(ev.id);
      const count = ev.rsvpBase + (going ? 1 : 0);
      return `
        <article class="panel panel-pad" style="display:flex;flex-direction:column;gap:8px;">
          ${ui.mediaCardHtml({ image: ev.image, category: ev.category, title: ev.title, tag: ev.organizer + " · " + ev.category })}
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;">
            <span class="badge ${ui.badgeClassForCategory(ev.category)}">${ui.esc(ev.category)}</span>
            <span class="mono text-xs muted">${ui.esc(ui.formatDateShort(ev.date))} · ${ui.esc(ev.time)}</span>
          </div>
          <h3 style="font-size:0.98rem;font-weight:700;line-height:1.28;">${ui.esc(ev.title)}</h3>
          <p class="text-sm muted">${ui.esc(ev.desc)}</p>
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;padding-top:8px;border-top:1px solid var(--border-subtle);flex-wrap:wrap;">
            <span class="mono text-xs muted">${ui.esc(ev.organizer)} · ${ui.esc(ev.venue)}</span>
            <button type="button" class="btn btn-xs" data-ics="${ui.esc(ev.id)}">+ Calendar file</button>
            <button type="button" class="btn btn-xs ${going ? "is-active" : ""}" data-rsvp="${ui.esc(ev.id)}">
              ${going ? "Going ✓" : "RSVP"} ${ev.rsvpBase > 0 || going ? `(${count})` : ""}
            </button>
          </div>
        </article>
      `;
    }

    function draw() {
      const state = store.get();
      const events = getFilteredEvents();
      const eventsByDate = {};
      events.forEach((ev) => {
        if (!eventsByDate[ev.date]) eventsByDate[ev.date] = [];
        eventsByDate[ev.date].push(ev);
      });

      const monthName = new Date(viewYear, viewMonth, 1).toLocaleDateString("en-IN", {
        month: "long",
        year: "numeric"
      });

      // Build 6-week calendar cells (Mon-start)
      const firstDay = new Date(viewYear, viewMonth, 1);
      const startOffset = (firstDay.getDay() + 6) % 7; // Mon=0..Sun=6
      const cells = [];
      for (let i = 0; i < 42; i++) {
        const dt = new Date(viewYear, viewMonth, 1 - startOffset + i);
        const iso = isoOf(dt.getFullYear(), dt.getMonth(), dt.getDate());
        cells.push({
          iso,
          day: dt.getDate(),
          inMonth: dt.getMonth() === viewMonth,
          items: eventsByDate[iso] || []
        });
      }

      const selectedEvents = eventsByDate[selectedIso] || [];

      let contentHtml = "";
      if (mode === "month") {
        contentHtml = `
          <div class="grid-aside">
            <div class="cal-shell">
              <div class="cal-head">
                <div class="cal-month-title">${ui.esc(monthName)}</div>
                <div style="display:flex;gap:6px;">
                  <button type="button" class="btn btn-sm" id="cal-prev">← Prev</button>
                  <button type="button" class="btn btn-sm" id="cal-today">Today</button>
                  <button type="button" class="btn btn-sm" id="cal-next">Next →</button>
                </div>
              </div>
              <div class="cal-weekdays">
                ${["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"].map((d) => `<div class="cal-weekday">${d}</div>`).join("")}
              </div>
              <div class="cal-grid">
                ${cells
                  .map(
                    (cell) => `
                    <div
                      class="cal-cell ${cell.inMonth ? "" : "is-other"} ${cell.iso === todayIso ? "is-today" : ""} ${cell.iso === selectedIso ? "is-selected" : ""}"
                      data-date="${cell.iso}"
                      role="button"
                      tabindex="0"
                      aria-label="${ui.esc(ui.formatDateFull(cell.iso))}, ${cell.items.length} events"
                    >
                      <span class="cal-day-num">${cell.day}</span>
                      ${cell.items
                        .slice(0, 2)
                        .map(
                          (ev) => `<div class="cal-pill cat-${ui.esc(ev.category.toLowerCase())}" title="${ui.esc(ev.title)}">${ui.esc(ev.title)}</div>`
                        )
                        .join("")}
                      ${cell.items.length > 2 ? `<div class="mono" style="font-size:0.62rem;color:var(--ink-muted);">+${cell.items.length - 2} more</div>` : ""}
                    </div>
                  `
                  )
                  .join("")}
              </div>
            </div>

            <aside style="display:flex;flex-direction:column;gap:12px;">
              <div class="panel panel-pad">
                <div class="mono-label">Selected Date</div>
                <div style="font-size:1.1rem;font-weight:700;margin-top:3px;">${ui.esc(ui.formatDateFull(selectedIso))}</div>
                <div class="text-xs muted" style="margin-top:2px;">${selectedEvents.length} scheduled item${selectedEvents.length === 1 ? "" : "s"}</div>
              </div>
              ${
                selectedEvents.length
                  ? selectedEvents.map(renderEventCard).join("")
                  : `<div class="empty-state"><span class="text-sm">No events on this date.</span><button type="button" class="btn btn-sm" id="switch-to-agenda">View all upcoming →</button></div>`
              }
            </aside>
          </div>
        `;
      } else {
        contentHtml = events.length
          ? `<div class="grid-2">${events.map(renderEventCard).join("")}</div>`
          : `<div class="empty-state"><strong>No events match this filter.</strong></div>`;
      }

      root.innerHTML = `
        <div class="container">
          <header class="page-head">
            <div class="page-head-left">
              <span class="mono-label">Student Portal / Events (CEMS-style)</span>
              <h1 class="page-title">Campus Event Calendar</h1>
              <p class="page-desc">One unified calendar for Yuvaan, club workshops, coding contests, sports, academic deadlines, and exams.</p>
            </div>
            <div class="page-actions">
              <div class="mode-switch">
                <button type="button" class="mode-tab ${mode === "month" ? "is-active" : ""}" id="mode-month" style="border:0;">Month Grid</button>
                <button type="button" class="mode-tab ${mode === "agenda" ? "is-active" : ""}" id="mode-agenda" style="border:0;">Agenda List</button>
              </div>
            </div>
          </header>

          <div class="toolbar">
            <div class="chip-row">
              ${CATS.map(
                (cat) => `
                <button type="button" class="chip ${activeCat === cat ? "is-active" : ""}" data-ev-cat="${cat}">
                  ${cat}
                </button>
              `
              ).join("")}
            </div>
            <button type="button" class="chip ${onlyRsvp ? "is-active" : ""}" id="toggle-rsvp">
              My RSVPs (${state.rsvps.length})
            </button>
          </div>

          ${contentHtml}
        </div>
      `;

      root.querySelector("#mode-month").onclick = () => {
        mode = "month";
        draw();
      };
      root.querySelector("#mode-agenda").onclick = () => {
        mode = "agenda";
        draw();
      };
      root.querySelector("#toggle-rsvp").onclick = () => {
        onlyRsvp = !onlyRsvp;
        draw();
      };

      root.querySelectorAll("[data-ev-cat]").forEach((btn) => {
        btn.addEventListener("click", () => {
          activeCat = btn.getAttribute("data-ev-cat");
          draw();
        });
      });

      if (mode === "month") {
        root.querySelector("#cal-prev").onclick = () => {
          viewMonth -= 1;
          if (viewMonth < 0) {
            viewMonth = 11;
            viewYear -= 1;
          }
          draw();
        };
        root.querySelector("#cal-next").onclick = () => {
          viewMonth += 1;
          if (viewMonth > 11) {
            viewMonth = 0;
            viewYear += 1;
          }
          draw();
        };
        root.querySelector("#cal-today").onclick = () => {
          viewYear = today.getFullYear();
          viewMonth = today.getMonth();
          selectedIso = todayIso;
          draw();
        };
        root.querySelectorAll("[data-date]").forEach((cell) => {
          const pick = () => {
            selectedIso = cell.getAttribute("data-date");
            ui.keepFocus(root, draw);
          };
          cell.addEventListener("click", pick);
          cell.addEventListener("keydown", (e) => {
            if (e.key === "Enter" || e.key === " ") {
              e.preventDefault();
              pick();
            }
          });
        });
        const agendaJump = root.querySelector("#switch-to-agenda");
        if (agendaJump) {
          agendaJump.onclick = () => {
            mode = "agenda";
            draw();
          };
        }
      }

      root.querySelectorAll("[data-rsvp]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const id = btn.getAttribute("data-rsvp");
          const ev = D.events.find((e) => e.id === id);
          const going = store.toggleRsvp(id);
          ui.toast(going ? `RSVP saved for ${ev.title}` : `RSVP cancelled`);
          draw();
        });
      });
      root.querySelectorAll("[data-ics]").forEach((btn) => {
        btn.addEventListener("click", () => {
          const ev = D.events.find((e) => e.id === btn.getAttribute("data-ics"));
          const endMin = Math.min(plan.toMin(ev.time) + 90, 1439);
          const end = `${String(Math.floor(endMin / 60)).padStart(2, "0")}:${String(endMin % 60).padStart(2, "0")}`;
          ui.download(`${ev.id}.ics`, plan.icsFile([{ uid: ev.id, title: ev.title, place: ev.venue, date: ev.date, start: ev.time, end }]), "text/calendar");
          ui.toast("Downloaded. Open the file to add it to your calendar.");
        });
      });
      ui.bindMediaZoom(root);
    }

    draw();
  }

  window.OneIIITG.views.calendar = renderCalendar;
})();
