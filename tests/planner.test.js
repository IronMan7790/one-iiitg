// Run with: node --test
const test = require("node:test");
const assert = require("node:assert/strict");
const fs = require("node:fs");
const path = require("node:path");

global.window = {};
for (const f of ["data.js", "campus-data.js", "planner.js", "exams.js"]) {
  (0, eval)(fs.readFileSync(path.join(__dirname, "../js", f), "utf8"));
}
const { plan, exams, DATA } = window.OneIIITG;
const A = { branch: "CSE", semester: 2, section: 2, group: 1 };

test("every plan uses known courses and has no empty courses", () => {
  Object.keys(DATA.timetable.plans).forEach((key) => {
    const [branch, semester] = key.split("-");
    [1, 2].forEach((group) => {
      const sel = { branch, semester: Number(semester), section: 1, group };
      const total = DATA.timetable.days.flatMap((d) => plan.classesFor(sel, d));
      assert.ok(total.length >= 9, key);
      assert.equal(new Set(total.map((c) => c.code)).size, plan.coursesFor(sel).length, key);
    });
  });
});

test("lab group 2 swaps the Monday and Tuesday labs", () => {
  const lab = (sel, d) => plan.classesFor(sel, d).some((c) => c.code === "CS112");
  assert.ok(lab(A, "Mon") && !lab(A, "Tue"));
  assert.ok(lab({ ...A, group: 2 }, "Tue") && !lab({ ...A, group: 2 }, "Mon"));
});

test("live class: during, between, and after Friday", () => {
  const during = plan.liveClass(A, new Date(2026, 11, 21, 9, 30)); // Monday
  assert.equal(during.current.code, "CS102");
  assert.equal(during.next.code, "EC102");
  const gap = plan.liveClass(A, new Date(2026, 11, 21, 11, 5));
  assert.equal(gap.current, null);
  assert.equal(gap.next.code, "MA102");
  const friday = plan.liveClass(A, new Date(2026, 11, 25, 18, 0));
  assert.equal(friday.next.date, "2026-12-28");
});

test("CGPA maths", () => {
  const grades = [{ credits: 4, grade: "AA" }, { credits: 4, grade: "BB" }];
  assert.equal(plan.computeSgpa(grades).sgpa, 9);
  assert.equal(plan.computeCgpa(grades, 8, 7), 8);
  assert.equal(plan.sgpaNeeded(8, 8, 8, 7), 9);
  assert.equal(plan.computeCgpa([], 0, 0), 0);
});

test("missing Monday counts every Monday class", () => {
  const res = plan.missDays(A, ["Mon"], () => ({ attended: 9, total: 10 }));
  const cs = res.find((x) => x.course.code === "CS102");
  assert.equal(cs.missed, 1);
  assert.ok(Math.abs(cs.after - (9 / 11) * 100) < 1e-9);
});

test("meals: weekday and weekend times, and after dinner", () => {
  assert.equal(plan.liveMeal(new Date(2026, 11, 21, 8, 0)).serving, true);
  assert.equal(plan.liveMeal(new Date(2026, 11, 26, 7, 45)).serving, false); // Saturday opens at 8
  const late = plan.liveMeal(new Date(2026, 11, 21, 22, 0));
  assert.deepEqual([late.meal, late.day], ["Breakfast", "Tue"]);
});

test("calendar file has one weekly event per class", () => {
  const ics = plan.timetableIcs(A);
  const classes = DATA.timetable.days.flatMap((d) => plan.classesFor(A, d)).length;
  assert.equal(ics.match(/BEGIN:VEVENT/g).length, classes);
  assert.equal(ics.match(/RRULE:FREQ=WEEKLY/g).length, classes);
});

test("exams: theory has four, labs have two, for every plan and any day", () => {
  Object.keys(DATA.timetable.plans).forEach((key) => {
    const [branch, semester] = key.split("-");
    const sel = { branch, semester: Number(semester), section: 1, group: 5 };
    for (let d = 0; d < 7; d++) {
      const today = plan.addDays("2026-12-21", d);
      plan.coursesFor(sel).forEach((c) => {
        const list = exams.forCourse(c, sel, today);
        assert.equal(list.length, exams.kindOf(c) === "theory" ? 4 : 2);
        list.forEach((x) => {
          assert.ok(!["Sat", "Sun"].includes(plan.dayName(x.date)));
          if (x.status === "announced") assert.ok(plan.addDays(x.date, exams.RESULT_DAYS) <= today, `${c.code} ${x.id}`);
        });
      });
    }
  });
});

test("section names follow the year", () => {
  const names = (code, sel) => exams.unitsFor(plan.findCourse(code), sel).map((u) => u.name).join();
  assert.equal(names("CS102", A), "S11,S12,S13,S14");
  assert.equal(names("CS112", A), "G11,G12,G13,G14,G15");
  assert.equal(names("CS202", { ...A, semester: 4 }), "S21,S22,S23,S24");
});

test("marks are stable, within range, and add up", () => {
  const c = plan.findCourse("CS102");
  const quiz = exams.forCourse(c, A)[0];
  const r = exams.results(c, quiz, A);
  assert.deepEqual(r, exams.results(c, quiz, A));
  const mine = r.units.find((u) => u.isMine);
  assert.ok(mine.low <= r.mine && r.mine <= mine.high && r.all.high <= quiz.max && r.all.low >= 0);
  assert.equal(r.bins.reduce((a, b) => a + b), r.all.count);
  assert.equal(r.all.high, Math.max(...r.units.map((u) => u.high)));
  const weighted = r.units.reduce((n, u) => n + u.avg * u.count, 0) / r.all.count;
  assert.ok(Math.abs(weighted - r.all.avg) < 1e-9);
});

test("no two of my exams clash", () => {
  Object.keys(DATA.timetable.plans).forEach((key) => {
    const [branch, semester] = key.split("-");
    const sel = { branch, semester: Number(semester), section: 1, group: 1 };
    for (let d = 0; d < 7; d++) {
      const all = plan.coursesFor(sel).flatMap((c) => exams.forCourse(c, sel, plan.addDays("2026-12-21", d)));
      all.forEach((a, i) => all.slice(i + 1).forEach((b) => assert.ok(a.date !== b.date || a.end <= b.start || b.end <= a.start, `${key} day ${d}: ${a.code} ${a.id} and ${b.code} ${b.id}`)));
    }
  });
});
