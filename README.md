# OneIIITG — IIIT Guwahati Campus & Student Portal (Demo v1)

A fast, **Minimal Swiss Utility** redesign concept for **IIIT Guwahati**, combining a clean public institute website with an **IRIS-inspired student portal**—built with **plain HTML, CSS, and JavaScript** (zero build tools).

> **Note:** This is an independent student demo concept, not an official IIIT Guwahati website. Sample student records, faculty names, notices, and event dates are stored locally in your browser (`localStorage`).

## How to Run
1. **Instant (no install needed):** Double-click `index.html` in File Explorer to open it in Chrome/Edge.
   Because scripts use classic ordered loading and hash routing (`#/home`, `#/profile`), it works cleanly over `file://`.
2. **Optional local server:** If you have Python or VS Code Live Server, you can also serve this folder directly (e.g., `python -m http.server 5500`).

## What's Inside

### Institute Redesign (`Institute` mode)
- **Home (`#/home`):** Editorial Swiss masthead, upcoming campus agenda, snapshot metrics, launch tiles into every student module, latest notices, department strip, and flagship fests (Yuvaan, Entropy/Invicta, Sankalp).
- **Departments & Faculty (`#/departments`):** CSE, ECE, Science & Math, and HSS overview + searchable/filterable faculty directory.
- **Admissions (`#/admissions`):** Clean matrix for B.Tech, M.Tech, and Ph.D. programs.
- **Research (`#/research`):** Lab & publication highlight cards (ready for a future BTP/project board).

### Student Portal (`Student Portal` mode)
- **Student Profile (`#/profile`):** Digital ID card, editable demo details, degree credit progress bar, projected CGPA, attendance summary, unread notices, followed clubs, and saved RSVPs.
- **Academics (`#/academics`):**
  - Weekly Mon–Fri **Timetable** (highlights today)
  - Interactive **Attendance Tracker** (`+ Present` / `+ Absent` with exact 75% safe/short math)
  - Live **SGPA / CGPA Calculator** (10-point scale, add/remove courses)
  - **Courses & PYQ Vault** starter table
- **Notices Board (`#/notices`):** Search, category pills, unread/saved filters, mark all read, reader modal, and a **Post Demo Notice** composer.
- **Clubs & Gymkhana (`#/clubs`):** All 4 boards (Technical, Cultural, Sports, Welfare), follow toggles, detail modal, and linked events.
- **Event Calendar (`#/calendar`):** Month grid + Agenda list toggle, category filters, date inspector, and persistent **RSVP** tracking.

### Global Extras
- **Quick Search (`Ctrl+K` or `/`):** Jump instantly to any page, notice, club, or event.
- **Light / Dark Mode toggle** in the top bar.
- **Reset local demo data** button in the footer.

## Project Structure
```text
one-iiitg/
├── index.html             # Single shell + ordered script/style tags
├── styles/
│   ├── tokens.css         # Colors, typography, spacing, dark theme
│   ├── base.css           # Reset, buttons, badges, inputs, chips
│   ├── layout.css         # Header, ribbon, Swiss grids, responsive rules
│   └── components.css     # Hero, ID card, timetable, notices, calendar, modals
├── js/
│   ├── data.js            # All IIITG content & sample records (edit here!)
│   ├── store.js           # localStorage persistence layer
│   ├── ui.js              # Escaping, date formatting, modal & toast helpers
│   ├── app.js             # Hash router, nav bar, theme, Ctrl+K palette
│   └── views/
│       ├── public.js      # Home, Departments, Admissions, Research
│       ├── student.js     # Profile & Academics workbench
│       ├── notices.js     # Notices & circular board
│       ├── clubs.js       # Gymkhana clubs directory
│       └── calendar.js    # Month grid & agenda event calendar
├── README.md
└── ARCHITECTURE.md
```

## Portability
This folder has zero lock-in and zero build dependencies—you can initialize Git, push it to GitHub (and deploy free on **GitHub Pages**), or open it directly in **VS Code**, **Cursor**, or **Claude Code**.

## Next Ideas for v2
- Real authentication restricted to `@iiitg.ac.in`
- Backend API + PostgreSQL (notices, club posting roles, real event RSVPs)
- Hostel & mess menu + weekly issue/feedback tracker
- Lost & Found board
- Placement / CDC eligibility tracker
