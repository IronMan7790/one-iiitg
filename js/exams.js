/* =========================================================
   OneIIITG — Exam schedule, seating, papers and marks (dummy)
   No page access and no storage. Marks come from a seeded
   generator, so they stay the same on every visit.
   Sections: S11..S14 (theory). Groups: G11..G15 (labs).
   The first digit is the year of study: S21, G21 in 2nd year.
   ========================================================= */

window.OneIIITG = window.OneIIITG || {};

(function () {
  const plan = window.OneIIITG.plan;

  // "from" is in working days from today. Each subject is "step" days after the previous one,
  // and the ranges do not overlap, so two exams never clash.
  const PATTERN = {
    theory: [
      { id: "quiz1", name: "Quiz 1", type: "Quiz", max: 10, mins: 45, from: -32, step: 1 },
      { id: "mid", name: "Mid-Sem", type: "Mid-Sem", max: 30, mins: 120, from: -16, step: 1 },
      { id: "quiz2", name: "Quiz 2", type: "Quiz", max: 10, mins: 45, from: 1, step: 1 },
      { id: "end", name: "End-Sem", type: "End-Sem", max: 50, mins: 180, from: 20, step: 2 }
    ],
    lab: [
      { id: "labmid", name: "Lab Mid-Sem", type: "Lab", max: 40, mins: 90, from: -9, step: 1 },
      { id: "labend", name: "Lab End-Sem", type: "Lab", max: 60, mins: 120, from: 10, step: 1 }
    ],
    project: [
      { id: "projmid", name: "Mid review", type: "Review", max: 40, mins: 30, from: -9, step: 1 },
      { id: "projend", name: "Final review", type: "Review", max: 60, mins: 45, from: 33, step: 1 }
    ]
  };
  const SEATING_DAYS = 5; // seating comes out this many days before
  const RESULT_DAYS = 3; // marks come out this many days after

  /* ---------- Seeded random numbers ---------- */
  function hash(text) {
    let h = 2166136261;
    for (const ch of text) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
    return h >>> 0;
  }
  function random(seedText) {
    let a = hash(seedText);
    return () => {
      a = (a + 0x6d2b79f5) | 0;
      let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  }

  const kindOf = (course) => (course.type === "Lab" ? "lab" : course.type === "Project" ? "project" : "theory");

  function unitsFor(course, sel) {
    const lab = kindOf(course) === "lab";
    const mine = lab ? sel.group : sel.section;
    return Array.from({ length: lab ? 5 : 4 }, (_, i) => ({ name: `${lab ? "G" : "S"}${sel.semester / 2}${i + 1}`, isMine: i + 1 === mine }));
  }

  function addWorkdays(iso, n) {
    const step = Math.sign(n);
    let date = iso;
    let left = Math.abs(n);
    while (left > 0) {
      date = plan.addDays(date, step);
      if (!["Sat", "Sun"].includes(plan.dayName(date))) left--;
    }
    return date;
  }

  /* ---------- Schedule ----------
     status: "announced" (marks out), "awaited" (exam over, marks not out),
             "seated" (coming up, seating out), "later" (seating not out) */
  function forCourse(course, sel, today = plan.todayIso()) {
    const index = Math.max(0, plan.coursesFor(sel).findIndex((c) => c.code === course.code));
    return PATTERN[kindOf(course)].map((x) => {
      const date = addWorkdays(today, x.from + index * x.step);
      const start = ["09:00", "11:30", "14:30"][index % 3];
      const endMin = plan.toMin(start) + x.mins;
      const end = `${String(Math.floor(endMin / 60)).padStart(2, "0")}:${String(endMin % 60).padStart(2, "0")}`;
      let status;
      if (date < today) status = x.id === "mid" && index % 3 === 2 ? "awaited" : "announced";
      else status = plan.daysBetween(today, date) <= SEATING_DAYS ? "seated" : "later";
      return { ...x, code: course.code, date, start, end, status };
    });
  }

  /* ---------- Seating ---------- */
  const ROWS = 7;
  const COLS = 6;
  function seating(course, exam, sel, rollNo) {
    const shift = hash(course.code + exam.id) % 4;
    const lab = kindOf(course) === "lab";
    const theoryRooms = ["LT-1", "LT-2", "CR-204", "CR-203"];
    const rooms = unitsFor(course, sel).map((u, i) => ({
      ...u,
      room: lab ? `${course.code.startsWith("EC") ? "ECE Lab" : "CL"}-${i + 1}` : theoryRooms[(i + shift) % 4]
    }));
    const n = hash(`${course.code}|${exam.id}|${rollNo}`) % (ROWS * COLS);
    const row = Math.floor(n / COLS);
    const col = n % COLS;
    return { rooms, room: rooms.find((r) => r.isMine).room, row, col, rows: ROWS, cols: COLS, label: `${"ABCDEFG"[row]}${col + 1}` };
  }

  /* ---------- Marks ---------- */
  const half = (x) => Math.round(x * 2) / 2;
  const mean = (list) => list.reduce((a, b) => a + b, 0) / list.length;
  const summary = (list) => ({ count: list.length, avg: mean(list), high: Math.max(...list), low: Math.min(...list) });

  function myMarks(code, exam) {
    return half(exam.max * (0.58 + random(`${code}|${exam.id}|me`)() * 0.37));
  }

  function results(course, exam, sel) {
    const mine = myMarks(course.code, exam);
    const level = 0.56 + random(`${course.code}|${exam.id}`)() * 0.14;
    const all = [];
    const units = unitsFor(course, sel).map((u) => {
      const rnd = random(`${course.code}|${exam.id}|${u.name}`);
      const centre = level + (rnd() - 0.5) * 0.16;
      const count = (kindOf(course) === "lab" ? 28 : 36) + Math.floor(rnd() * 5);
      const list = Array.from({ length: count }, () => {
        const spread = (rnd() + rnd() + rnd() + rnd() - 2) * 0.28;
        return half(exam.max * Math.min(1, Math.max(0.05, centre + spread)));
      });
      if (u.isMine) list[0] = mine;
      all.push(...list);
      return { ...u, ...summary(list) };
    });
    const bins = Array(10).fill(0);
    const binOf = (m) => Math.min(9, Math.floor((m / exam.max) * 10));
    all.forEach((m) => bins[binOf(m)]++);
    return { mine, units, all: summary(all), below: Math.round((all.filter((m) => m < mine).length / all.length) * 100), bins, myBin: binOf(mine) };
  }

  // Marks so far in one course, counting only announced exams
  function total(course, sel, today) {
    const done = forCourse(course, sel, today).filter((x) => x.status === "announced");
    return { got: done.reduce((n, x) => n + myMarks(course.code, x), 0), outOf: done.reduce((n, x) => n + x.max, 0) };
  }

  /* ---------- Sample question papers (also used by the library) ---------- */
  function paper(course, { type, max, mins }) {
    const [a, b, c, d] = course.topics;
    const low = (s) => (/^[A-Z][a-z]/.test(s) ? s[0].toLowerCase() + s.slice(1) : s);
    const time = mins % 60 ? `${mins} minutes` : `${mins / 60} hour${mins > 60 ? "s" : ""}`;
    const meta = `Time: ${time} · Maximum marks: ${max}`;
    if (type === "Lab") {
      return {
        meta,
        lines: [`Task 1. Complete and demonstrate: ${low(a)}. (${max * 0.3})`, `Task 2. Complete and demonstrate: ${low(c)}. (${max * 0.3})`, `Task 3. Record your observations and explain the result. (${max * 0.2})`, `Viva. Questions on ${low(b)} and ${low(d)}. (${max * 0.2})`]
      };
    }
    if (type === "Review") return { meta, lines: course.topics.map((t, i) => `${i + 1}. ${t} (${max / 4})`) };
    const q = max / 5;
    return {
      meta,
      lines: [
        `Q1. Explain ${low(a)} with a suitable example. (${q})`,
        `Q2. Solve a numerical or design problem based on ${low(b)}. (${q})`,
        `Q3. Compare two approaches to ${low(c)} and say when you would use each. (${q})`,
        `Q4. Write short notes on ${low(d)}. (${q})`,
        `Q5. A question combining ${low(a)} and ${low(d)}. (${q})`
      ]
    };
  }

  /* ---------- Messages: seating and marks, newest first ---------- */
  function messages(sel, rollNo, today = plan.todayIso()) {
    const list = [];
    plan.coursesFor(sel).forEach((course) =>
      forCourse(course, sel, today).forEach((exam) => {
        const base = { code: course.code, exam: exam.id, name: `${course.code} ${exam.name}` };
        const id = `${sel.semester}|${course.code}|${exam.id}`;
        if (exam.status === "seated") {
          const s = seating(course, exam, sel, rollNo);
          list.push({ ...base, id: `${id}|seat`, kind: "Seating", posted: plan.addDays(exam.date, -SEATING_DAYS), title: `${base.name}: seating arrangement`, text: `${plan.relDay(exam.date, today)} at ${plan.fmtTime(exam.start)}. Your seat is ${s.label} in ${s.room}.` });
        }
        if (exam.status === "announced") {
          list.push({ ...base, id: `${id}|marks`, kind: "Marks", posted: plan.addDays(exam.date, RESULT_DAYS), title: `${base.name}: marks announced`, text: `You got ${myMarks(course.code, exam)} out of ${exam.max}.` });
        }
      })
    );
    return list.sort((a, b) => b.posted.localeCompare(a.posted) || a.id.localeCompare(b.id));
  }

  function nextExam(sel, today) {
    return plan.coursesFor(sel).flatMap((c) => forCourse(c, sel, today)).filter((x) => x.status === "seated").sort((a, b) => (a.date + a.start).localeCompare(b.date + b.start))[0] || null;
  }

  window.OneIIITG.exams = { kindOf, unitsFor, forCourse, seating, myMarks, results, total, paper, messages, nextExam, RESULT_DAYS };
})();
