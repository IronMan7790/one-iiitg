# OneIIITG — Architecture Notes

A quick map of how the app works, written to stay easy to read when modifying the project manually or handing it to another AI tool (like Claude Code).

## Core Design Choices
- **No build step / no ES modules:** All scripts attach to a single global namespace (`window.OneIIITG`) in strict load order inside `index.html`. This avoids browser CORS errors when opening `index.html` directly over `file://`.
- **Hash-based routing (`#/route?param=value`):** Handled in `js/app.js`. Every route maps to a function on `window.OneIIITG.views[route](rootEl, params)`.
- **Single source of data (`js/data.js`):** Updating departments, clubs, courses, timetable slots, notices, or events only requires editing `window.OneIIITG.DATA`.
- **Client-side persistence (`js/store.js`):** Wraps `localStorage` under key `oneiiitg_state_v1`. Any mutation calls registered subscribers so header badges and the top ribbon stay in sync automatically.
- **XSS-safe rendering:** All dynamic text rendered via template literals passes through `window.OneIIITG.ui.esc()`.

## Data Flow
`DATA (js/data.js)` + `localStorage (js/store.js)` → `views/*.js` render HTML strings into `#app` → DOM event listeners call `store.*` mutations → view redraws + subscribers update nav/ribbon.

## Adding a New Page / Module
1. Add any seed data to `js/data.js`.
2. Create `js/views/<name>.js` and register `window.OneIIITG.views.<name> = renderFn`.
3. Include the `<script src="js/views/<name>.js"></script>` tag in `index.html` before `js/app.js`.
4. Add a nav entry to `PUBLIC_NAV` or `STUDENT_NAV` (and the `Ctrl+K` corpus) inside `js/app.js`.
