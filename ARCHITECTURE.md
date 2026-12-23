# How OneIIITG works

- **No build step.** Scripts load in order from `index.html` and share one global, `window.OneIIITG`. This lets the page run by double-clicking it.
- **Pages are hash routes** (`#/library?code=CS102`). `js/app.js` calls `OneIIITG.views[route](element, params)`.
- **Data flow:** sample data + `localStorage` → `store` → a view draws HTML → clicks call `store` methods → the view redraws.

| File | Job |
|---|---|
| `js/data.js`, `js/campus-data.js` | All sample data |
| `js/planner.js` | Dates, timetable, attendance, CGPA, mess times, calendar files. No page access, covered by `tests/` |
| `js/exams.js` | Exam dates, seating, sample papers and dummy marks. Also covered by `tests/` |
| `js/store.js` | Saved state, under the key `oneiiitg_state_v2` |
| `js/ui.js` | Escaping, dialogs, messages, image upload, downloads |
| `js/app.js` | Router, sidebar, phone navigation, quick search |
| `js/views/*.js` | One file per page or pair of pages |

## Rules worth keeping
- Pass every piece of user text through `ui.esc()` before putting it in HTML.
- `store.add…()` returns `false` when browser storage is full. Check it before saying "posted".
- Use `plan.todayIso()` for dates. `toISOString()` gives the wrong day in India before 5:30 AM.
- Redraw with `ui.keepFocus(root, draw)` so keyboard users keep their place.
- Write dates inside sample text as `{{2026-12-28}}` so they move with the rest.

## Add a page
1. Create `js/views/name.js` and set `OneIIITG.views.name = (root, params) => { … }`.
2. Add its `<script>` to `index.html` before `js/app.js`.
3. Add it to `SIDEBAR_GROUPS` in `js/app.js`. Search picks it up automatically.
