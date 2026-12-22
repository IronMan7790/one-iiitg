/* =========================================================
   OneIIITG — Ready-to-Fill Section Stubs (from Mail Scan)
   Clean empty placeholders with zero hardcoded email data,
   ready for you to populate one by one later.
   ========================================================= */

window.OneIIITG = window.OneIIITG || {};
window.OneIIITG.views = window.OneIIITG.views || {};

(function () {
  const ui = window.OneIIITG.ui;

  function renderSectionStub(root, cfg) {
    root.innerHTML = `
      <header class="page-head">
        <div class="page-head-left">
          <span class="mono-label">${ui.esc(cfg.group)} / ${ui.esc(cfg.label)}</span>
          <h1 class="page-title">${ui.esc(cfg.title)}</h1>
          <p class="page-desc">${ui.esc(cfg.desc)}</p>
        </div>
        <div class="page-actions">
          <a href="#/portal" class="btn btn-sm">← Back to Home Feed</a>
        </div>
      </header>

      <div class="sp-card" style="padding:36px 24px;text-align:center;">
        <div style="font-size:1.6rem;margin-bottom:8px;" aria-hidden="true">${cfg.icon}</div>
        <h2 style="font-size:1.05rem;font-weight:700;margin-bottom:6px;">Section Ready — Data Not Added Yet</h2>
        <p class="text-sm muted" style="max-width:520px;margin:0 auto 16px;">
          ${ui.esc(cfg.note)}
        </p>
        <div class="chip-row" style="justify-content:center;">
          ${cfg.planned.map((tag) => `<span class="sp-pill">${ui.esc(tag)}</span>`).join("")}
        </div>
      </div>
    `;
  }

  window.OneIIITG.views.scholarships = (root) =>
    renderSectionStub(root, {
      group: "Career",
      label: "Scholarships",
      icon: "◎",
      title: "Scholarships & Fellowships",
      desc: "Dedicated board for merit scholarships, national fellowships, bursaries, and financial aid deadlines.",
      note: "Placeholder ready for NSP, IndiaAI Fellowship, Aspire, and institute bursary opportunities once you review and add details.",
      planned: ["Eligibility", "Amount / Stipend", "Deadline", "Official Link", "Saved Tracker"]
    });

  window.OneIIITG.views.fests = (root) =>
    renderSectionStub(root, {
      group: "Events & Clubs",
      label: "Fests & E-Cell",
      icon: "✦",
      title: "IIITG Fests, E-Cell & Highlights",
      desc: "Central space for Yuvaan, INIZIO, Entropy, club campaigns, photo recaps, and volunteer calls.",
      note: "Placeholder ready for fest announcements, T-shirt/design contests, merchandise distribution, and cultural galleries.",
      planned: ["Yuvaan", "INIZIO", "Entropy", "Photo Galleries", "Volunteer Calls"]
    });

  window.OneIIITG.views.utilities = (root) =>
    renderSectionStub(root, {
      group: "Campus Groups",
      label: "Utilities & Alerts",
      icon: "⚡",
      title: "Hostel Utilities & Campus Alerts",
      desc: "Quick operational alerts for water supply, Wi-Fi/LAN outages, traffic diversions, warden updates, and mess billing.",
      note: "Placeholder ready for live campus status updates and restoration timelines.",
      planned: ["Water Supply", "Wi-Fi / LAN", "Mess Bills", "Warden Notices", "Road Alerts"]
    });

  window.OneIIITG.views.circulars = (root) =>
    renderSectionStub(root, {
      group: "Campus Groups",
      label: "Admin & Library",
      icon: "▤",
      title: "Admin, Registration & Library",
      desc: "Official non-score circulars: holiday list, winter/monsoon registration, ID cards, library rules, and visiting doctor schedule.",
      note: "Placeholder ready for structured admin notices, PDF links, and timetable adjustments.",
      planned: ["Holiday List", "Registration", "ID Cards", "Library Hours", "Doctor Schedule"]
    });

  window.OneIIITG.views.welfare = (root) =>
    renderSectionStub(root, {
      group: "Campus Groups",
      label: "Welfare & Care",
      icon: "♡",
      title: "Welfare, Mental Health & Outreach",
      desc: "Student well-being updates, Tele MANAS resources, mindfulness sessions, anti-drug notices, and social drives.",
      note: "Placeholder ready for Secretary Welfare events, helplines, and campus campaigns.",
      planned: ["Tele MANAS", "Mindfulness", "Social Drives", "Helplines", "Awareness"]
    });

  window.OneIIITG.views.excluded = (root) =>
    renderSectionStub(root, {
      group: "My Space",
      label: "Mail Filter Rules",
      icon: "⊘",
      title: "Excluded / Private Mail Categories",
      desc: "Documents which email types are intentionally kept out of the public portal.",
      note: "Marks, answer scripts, quiz/lab scores, Classroom assignments, individual finance replies, security alerts, and promo spam stay excluded.",
      planned: ["No Marks / Grades", "No Answer Scripts", "No Security Alerts", "No Promo Spam", "Private Only"]
    });
})();
