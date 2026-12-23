/* =========================================================
   OneIIITG — Pure date, timetable, CGPA and mess logic.
   No DOM and no storage here, so it is easy to test
   (see tests/planner.test.js).
   ========================================================= */

window.OneIIITG = window.OneIIITG || {};

(function () {
  const D = window.OneIIITG.DATA;
  const WEEKDAYS = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
  const MEALS = ["Breakfast", "Lunch", "Snacks", "Dinner"];
  const pad = (n) => String(n).padStart(2, "0");

  /* ---------- Dates (always local time, never UTC) ---------- */
  const isoOf = (d) => `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
  const todayIso = () => isoOf(new Date());
  function parseIso(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    return new Date(y, m - 1, d);
  }
  function addDays(iso, n) {
    const d = parseIso(iso);
    d.setDate(d.getDate() + n);
    return isoOf(d);
  }
  const daysBetween = (a, b) => Math.round((parseIso(b) - parseIso(a)) / 86400000);
  const dayName = (iso) => WEEKDAYS[parseIso(iso).getDay()];
  const toMin = (t) => Number(t.slice(0, 2)) * 60 + Number(t.slice(3, 5));
  const nowMin = (d) => d.getHours() * 60 + d.getMinutes();
  function fmtTime(t) {
    const h = Number(t.slice(0, 2));
    return `${h % 12 || 12}:${t.slice(3, 5)} ${h < 12 ? "AM" : "PM"}`;
  }
  function relDay(iso, from = todayIso()) {
    const n = daysBetween(from, iso);
    if (n === 0) return "Today";
    if (n === 1) return "Tomorrow";
    if (n === -1) return "Yesterday";
    return n > 0 ? `In ${n} days` : `${-n} days ago`;
  }

  /* ---------- Keep the demo fresh ----------
     Sample dates were written for 23 Dec 2026. Shift them so the demo
     always looks current. {{2026-12-28}} inside text is shifted too. */
  const DATA_ANCHOR = "2026-12-23";
  function shiftDemoDates(today) {
    const offset = Math.max(0, daysBetween(DATA_ANCHOR, today));
    const shortDate = (iso) => parseIso(iso).toLocaleDateString("en-IN", { day: "numeric", month: "short" });
    [D.notices, D.events, D.marketItems, D.lostFoundItems, D.hostelIssues, D.placements, D.internships, D.externalEvents].forEach((list) =>
      list.forEach((item) =>
        Object.keys(item).forEach((k) => {
          const v = item[k];
          if (typeof v !== "string") return;
          if (/^\d{4}-\d{2}-\d{2}$/.test(v)) item[k] = addDays(v, offset);
          else item[k] = v.replace(/\{\{(\d{4}-\d{2}-\d{2})\}\}/g, (m, iso) => shortDate(addDays(iso, offset)));
        })
      )
    );
    D.cabs.forEach((c) => (c.date = addDays(today, c.day)));
  }

  /* ---------- Timetable. sel = { branch, semester, section: 1-4, group: 1-5 } ---------- */
  const findCourse = (code) => D.catalog.find((c) => c.code === code);
  const gridOf = (sel) => D.timetable.plans[`${sel.branch}-${sel.semester}`];

  function coursesFor(sel) {
    const codes = new Set(gridOf(sel).flat().filter(Boolean).map((x) => x.split("/")[0]));
    return D.catalog.filter((c) => codes.has(c.code));
  }

  function classesFor(sel, day) {
    let col = D.timetable.days.indexOf(day);
    if (col < 0) return [];
    return D.timetable.slots
      .map(([start, end], row) => {
        // Even lab groups swap Mon/Tue and Wed/Thu afternoons
        const c = sel.group % 2 === 0 && row === 3 && col < 4 ? col ^ 1 : col;
        const cell = gridOf(sel)[row][c];
        if (!cell) return null;
        const [code, kind = "lec"] = cell.split("/");
        const info = findCourse(code);
        return { start, end, code, kind, name: info.name, room: info.room, instructor: info.instructor };
      })
      .filter(Boolean);
  }

  function liveClass(sel, now = new Date()) {
    const today = isoOf(now);
    const mins = nowMin(now);
    const todays = classesFor(sel, dayName(today));
    const current = todays.find((c) => toMin(c.start) <= mins && mins < toMin(c.end)) || null;
    let next = todays.find((c) => toMin(c.start) > mins) || null;
    let date = today;
    for (let i = 1; !next && i <= 7; i++) {
      date = addDays(today, i);
      next = classesFor(sel, dayName(date))[0] || null;
    }
    return { current, next: next && { ...next, date }, mins };
  }

  /* ---------- Attendance ---------- */
  const pct = (a) => (a.total ? (a.attended / a.total) * 100 : 100);
  function missDays(sel, days, attendanceOf) {
    return coursesFor(sel).map((c) => {
      const missed = days.reduce((n, d) => n + classesFor(sel, d).filter((x) => x.code === c.code).length, 0);
      const cur = attendanceOf(c.code);
      return { course: c, missed, before: pct(cur), after: pct({ attended: cur.attended, total: cur.total + missed }) };
    });
  }

  /* ---------- Grades ---------- */
  function computeSgpa(grades) {
    let credits = 0;
    let points = 0;
    grades.forEach((g) => {
      const cr = Number(g.credits) || 0;
      credits += cr;
      points += cr * (D.gradePoints[g.grade] ?? 0);
    });
    return { credits, sgpa: credits ? points / credits : 0 };
  }
  function computeCgpa(grades, priorCredits, priorCgpa) {
    const { credits, sgpa } = computeSgpa(grades);
    const pc = Number(priorCredits) || 0;
    const total = pc + credits;
    return total ? (pc * (Number(priorCgpa) || 0) + credits * sgpa) / total : 0;
  }
  // SGPA needed this semester to finish on the target CGPA
  function sgpaNeeded(target, semCredits, priorCredits, priorCgpa) {
    if (!semCredits) return null;
    return (target * (priorCredits + semCredits) - priorCredits * priorCgpa) / semCredits;
  }

  /* ---------- Mess ---------- */
  const mealTimes = (day) => D.messMenu.timings[day === "Sat" || day === "Sun" ? "weekend" : "weekday"];
  function liveMeal(now = new Date()) {
    const today = isoOf(now);
    const mins = nowMin(now);
    const times = mealTimes(dayName(today));
    for (const meal of MEALS) {
      const [start, end] = times[meal];
      if (mins < toMin(end)) return { meal, start, end, day: dayName(today), serving: mins >= toMin(start), date: today };
    }
    const date = addDays(today, 1);
    const [start, end] = mealTimes(dayName(date)).Breakfast;
    return { meal: "Breakfast", start, end, day: dayName(date), serving: false, date };
  }

  /* ---------- Calendar export (.ics) ---------- */
  const icsText = (s) => String(s).replace(/\\/g, "\\\\").replace(/([,;])/g, "\\$1").replace(/\r?\n/g, "\\n");
  function icsEvent({ uid, title, place, date, start, end, weeks }) {
    const stamp = (t) => `${date.replace(/-/g, "")}T${t.replace(":", "")}00`;
    return [
      "BEGIN:VEVENT",
      `UID:${uid}@oneiiitg.demo`,
      `DTSTAMP:${new Date().toISOString().replace(/[-:]|\.\d+/g, "")}`,
      `DTSTART;TZID=Asia/Kolkata:${stamp(start)}`,
      `DTEND;TZID=Asia/Kolkata:${stamp(end)}`,
      ...(weeks ? [`RRULE:FREQ=WEEKLY;COUNT=${weeks}`] : []),
      `SUMMARY:${icsText(title)}`,
      `LOCATION:${icsText(place)}`,
      "END:VEVENT"
    ];
  }
  function icsFile(events) {
    return [
      "BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//OneIIITG//Demo//EN",
      "BEGIN:VTIMEZONE", "TZID:Asia/Kolkata", "BEGIN:STANDARD", "DTSTART:19700101T000000",
      "TZOFFSETFROM:+0530", "TZOFFSETTO:+0530", "TZNAME:IST", "END:STANDARD", "END:VTIMEZONE",
      ...events.flatMap(icsEvent),
      "END:VCALENDAR", ""
    ].join("\r\n");
  }
  function timetableIcs(sel, weeks = 16) {
    const events = [];
    for (let i = 0; i < 7; i++) {
      const date = addDays(todayIso(), i);
      classesFor(sel, dayName(date)).forEach((c) =>
        events.push({ uid: `${c.code}-${dayName(date)}-${c.start.replace(":", "")}`, title: `${c.code} ${c.name}`, place: c.room, date, start: c.start, end: c.end, weeks })
      );
    }
    return icsFile(events);
  }

  shiftDemoDates(todayIso());

  window.OneIIITG.plan = {
    WEEKDAYS, MEALS, isoOf, todayIso, parseIso, addDays, daysBetween, dayName, toMin, fmtTime, relDay,
    findCourse, coursesFor, classesFor, liveClass, pct, missDays,
    computeSgpa, computeCgpa, sgpaNeeded, mealTimes, liveMeal, icsFile, timetableIcs
  };
})();
