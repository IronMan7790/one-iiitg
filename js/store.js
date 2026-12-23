/* =========================================================
   OneIIITG — LocalStorage State Manager
   All edits (profile, attendance, notices, RSVPs, followed
   clubs, buy & sell, lost & found, hostel issues, placements,
   internships, external invites, SGPA, theme) stay in browser.
   ========================================================= */

window.OneIIITG = window.OneIIITG || {};

(function () {
  const STORAGE_KEY = "oneiiitg_state_v2";
  const D = window.OneIIITG.DATA;
  const plan = window.OneIIITG.plan;

  const defaultGrades = (sel) =>
    plan.coursesFor(sel).map((c) => ({ id: "g-" + c.code, code: c.code, name: c.name, credits: c.credits, grade: c.defaultGrade }));

  function buildDefaultState() {
    const sel = { branch: "CSE", semester: 2, section: 2, group: 1 };
    const today = plan.todayIso();
    return {
      theme: "light",
      profile: { ...D.defaultProfile },
      plan: sel,
      attendance: {},
      attLog: {}, // "2026-12-23|09:00|CS102" -> "present" | "absent" | "off"
      grades: defaultGrades(sel),
      readExamMsgs: [],
      savedPlans: {}, // grades and prior credits remembered per branch + semester

      tasks: [
        { id: "t-1", title: "Submit linked list assignment", tag: "CS112", due: plan.addDays(today, 1), done: false },
        { id: "t-2", title: "Confirm winter course registration", tag: "Admin", due: plan.addDays(today, 5), done: false },
        { id: "t-3", title: "Revise K-maps before the quiz", tag: "EC102", due: plan.addDays(today, 3), done: false },
        { id: "t-4", title: "Return library book", tag: "Personal", due: today, done: true }
      ],

      customLibrary: [],
      libraryVotes: [],
      savedLibrary: [],
      customRequests: [],
      requestVotes: [],

      customCabs: [],
      joinedCabs: [],

      mealRatings: {}, // "2026-12-23|Lunch" -> 1..5

      readNotices: ["n-6", "n-8"],
      bookmarkedNotices: ["n-1"],
      customNotices: [],
      followedClubs: ["c-prog", "c-gdsc"],
      rsvps: ["e-2", "e-8"],

      // Campus WhatsApp-replacement groups
      customMarket: [],
      marketSold: {}, // id -> true | false, overrides the sample value
      deletedMarketIds: [],

      customLostFound: [],
      lfResolved: {},
      deletedLfIds: [],

      customIssues: [],
      upvotedIssueIds: [],
      issueResolved: {},

      customPlacements: [],
      appliedPlacements: ["pl-1"],

      customInternships: [],
      savedInternships: ["in-1", "in-2"],

      customExternal: [],
      savedExternal: ["ex-1", "ex-2"]
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return buildDefaultState();
      const parsed = JSON.parse(raw);
      const base = buildDefaultState();
      // Lab groups used to be "A" and "B"
      if (parsed.plan && typeof parsed.plan.group === "string") parsed.plan.group = parsed.plan.group === "B" ? 2 : 1;
      return {
        ...base,
        ...parsed,
        profile: { ...base.profile, ...(parsed.profile || {}) },
        plan: { ...base.plan, ...(parsed.plan || {}) }
      };
    } catch {
      return buildDefaultState();
    }
  }

  let state = loadState();
  let lastSaved = JSON.stringify(state);
  const listeners = new Set();

  // Returns false (and undoes the change) when the browser's storage is full.
  function save() {
    const json = JSON.stringify(state);
    let ok = true;
    try {
      localStorage.setItem(STORAGE_KEY, json);
      lastSaved = json;
    } catch (err) {
      if (err && (err.name === "QuotaExceededError" || err.name === "NS_ERROR_DOM_QUOTA_REACHED")) {
        ok = false;
        state = JSON.parse(lastSaved);
        window.OneIIITG.ui.toast("Not saved: browser storage is full. Use a smaller photo or delete an old post.");
      }
      // Other errors mean storage is blocked (private mode): keep working in memory.
    }
    listeners.forEach((fn) => fn(state));
    return ok;
  }

  const newId = (prefix) => `${prefix}-${Date.now()}-${Math.floor(Math.random() * 1000)}`;

  function toggleInArray(arr, id) {
    const idx = arr.indexOf(id);
    if (idx >= 0) {
      arr.splice(idx, 1);
      return false;
    }
    arr.push(id);
    return true;
  }

  window.OneIIITG.store = {
    get() {
      return state;
    },
    subscribe(fn) {
      listeners.add(fn);
      return () => listeners.delete(fn);
    },
    reset() {
      state = buildDefaultState();
      save();
    },
    toggleTheme() {
      state.theme = state.theme === "dark" ? "light" : "dark";
      save();
      return state.theme;
    },
    updateProfile(patch) {
      state.profile = { ...state.profile, ...patch };
      return save();
    },
    /* Timetable selection */
    courses() {
      return plan.coursesFor(state.plan);
    },
    setPlan(patch) {
      const old = state.plan;
      const next = { ...old, ...patch };
      state.plan = next;
      if (old.branch !== next.branch || old.semester !== next.semester) {
        state.savedPlans[`${old.branch}-${old.semester}`] = {
          grades: state.grades,
          priorCredits: state.profile.priorCredits,
          priorCgpa: state.profile.priorCgpa
        };
        const saved = state.savedPlans[`${next.branch}-${next.semester}`];
        const gradYear = this.gradYear();
        state.grades = saved ? saved.grades : defaultGrades(next);
        state.profile = {
          ...state.profile,
          priorCredits: saved ? saved.priorCredits : D.priorCredits[next.semester],
          priorCgpa: saved ? saved.priorCgpa : state.profile.priorCgpa,
          branch: D.branches[next.branch],
          semester: `Semester ${D.semesters[next.semester]} · Winter 2027`,
          batch: `${gradYear - 4}–${gradYear}`
        };
      }
      return save();
    },
    gradYear() {
      return 2027 + (8 - state.plan.semester) / 2;
    },

    /* Exam messages (seating and marks) */
    examUnread() {
      return window.OneIIITG.exams.messages(state.plan, state.profile.rollNo).filter((m) => !state.readExamMsgs.includes(m.id)).length;
    },
    readExamMsgs(ids) {
      state.readExamMsgs = [...new Set([...state.readExamMsgs, ...ids])];
      return save();
    },

    /* Attendance */
    attendanceOf(code) {
      const c = plan.findCourse(code);
      return state.attendance[code] || { attended: c.attended, total: c.total };
    },
    overallAttendance() {
      return this.courses().reduce(
        (acc, c) => {
          const a = this.attendanceOf(c.code);
          return { attended: acc.attended + a.attended, total: acc.total + a.total };
        },
        { attended: 0, total: 0 }
      );
    },
    markAttendance(code, deltaAttended, deltaTotal) {
      const cur = this.attendanceOf(code);
      const total = Math.max(0, cur.total + deltaTotal);
      state.attendance[code] = { attended: Math.min(total, Math.max(0, cur.attended + deltaAttended)), total };
      return save();
    },
    classStatus(date, start, code) {
      return state.attLog[`${date}|${start}|${code}`] || null;
    },
    // Marking the same status twice clears it. Changing it undoes the earlier mark first.
    markClass(date, start, code, status) {
      const key = `${date}|${start}|${code}`;
      const effect = { present: [1, 1], absent: [0, 1], off: [0, 0] };
      const old = effect[state.attLog[key]] || [0, 0];
      const next = state.attLog[key] === status ? null : status;
      const add = effect[next] || [0, 0];
      if (next) state.attLog[key] = next;
      else delete state.attLog[key];
      this.markAttendance(code, add[0] - old[0], add[1] - old[1]);
      return next;
    },
    resetAttendance(code) {
      delete state.attendance[code];
      Object.keys(state.attLog).forEach((k) => k.endsWith("|" + code) && delete state.attLog[k]);
      return save();
    },

    /* Tasks */
    addTask(task) {
      state.tasks.push({ ...task, id: newId("t"), done: false });
      return save();
    },
    toggleTask(id) {
      const task = state.tasks.find((x) => x.id === id);
      task.done = !task.done;
      save();
      return task.done;
    },
    deleteTask(id) {
      state.tasks = state.tasks.filter((x) => x.id !== id);
      return save();
    },

    /* Study library */
    allLibrary() {
      return [...state.customLibrary, ...D.library].map((x) => ({ ...x, voted: state.libraryVotes.includes(x.id), votes: x.votes + (state.libraryVotes.includes(x.id) ? 1 : 0) }));
    },
    addLibraryItem(item) {
      state.customLibrary.unshift({ ...item, id: newId("lib"), votes: 0, by: state.profile.name, isMine: true });
      return save();
    },
    deleteLibraryItem(id) {
      state.customLibrary = state.customLibrary.filter((x) => x.id !== id);
      return save();
    },
    toggleLibraryVote(id) {
      const res = toggleInArray(state.libraryVotes, id);
      save();
      return res;
    },
    toggleLibrarySaved(id) {
      const res = toggleInArray(state.savedLibrary, id);
      save();
      return res;
    },
    allRequests() {
      return [...state.customRequests, ...D.libraryRequests]
        .map((x) => ({ ...x, voted: state.requestVotes.includes(x.id), votes: x.votes + (state.requestVotes.includes(x.id) ? 1 : 0) }))
        .sort((a, b) => b.votes - a.votes);
    },
    addRequest(item) {
      state.customRequests.unshift({ ...item, id: newId("rq"), votes: 1, by: state.profile.name, isMine: true });
      return save();
    },
    deleteRequest(id) {
      state.customRequests = state.customRequests.filter((x) => x.id !== id);
      return save();
    },
    toggleRequestVote(id) {
      const res = toggleInArray(state.requestVotes, id);
      save();
      return res;
    },

    /* Cab sharing */
    allCabs() {
      const now = new Date();
      const today = plan.isoOf(now);
      const mins = now.getHours() * 60 + now.getMinutes();
      return [...state.customCabs, ...D.cabs]
        .filter((c) => c.date > today || (c.date === today && plan.toMin(c.time) > mins))
        .map((c) => {
          const joined = state.joinedCabs.includes(c.id);
          return { ...c, joined, taken: c.taken + (joined ? 1 : 0) };
        })
        .sort((a, b) => (a.date + a.time).localeCompare(b.date + b.time));
    },
    addCab(item) {
      state.customCabs.push({ ...item, id: newId("cb"), taken: 1, host: state.profile.name, isMine: true });
      return save();
    },
    deleteCab(id) {
      state.customCabs = state.customCabs.filter((x) => x.id !== id);
      return save();
    },
    toggleCab(id) {
      const res = toggleInArray(state.joinedCabs, id);
      save();
      return res;
    },

    /* Mess ratings */
    rateMeal(date, meal, stars) {
      const key = `${date}|${meal}`;
      if (state.mealRatings[key] === stars) delete state.mealRatings[key];
      else state.mealRatings[key] = stars;
      return save();
    },

    setGrades(grades) {
      state.grades = grades;
      save();
    },
    currentCgpa() {
      return plan.computeCgpa(state.grades, state.profile.priorCredits, state.profile.priorCgpa);
    },

    /* Notices / Announcements */
    allNotices() {
      return [...state.customNotices, ...D.notices].sort((a, b) => {
        if (Boolean(a.pinned) !== Boolean(b.pinned)) return a.pinned ? -1 : 1;
        return b.date.localeCompare(a.date);
      });
    },
    markNoticeRead(id) {
      if (!state.readNotices.includes(id)) {
        state.readNotices.push(id);
        save();
      }
    },
    markAllNoticesRead() {
      state.readNotices = this.allNotices().map((n) => n.id);
      save();
    },
    toggleBookmark(id) {
      const res = toggleInArray(state.bookmarkedNotices, id);
      save();
      return res;
    },
    addCustomNotice(notice) {
      state.customNotices.unshift({
        ...notice,
        id: newId("custom"),
        pinned: Boolean(notice.pinned),
        attachments: []
      });
      return save();
    },
    unreadCount() {
      const readSet = new Set(state.readNotices);
      return this.allNotices().filter((n) => !readSet.has(n.id)).length;
    },

    /* Clubs & Campus Events */
    toggleFollowClub(id) {
      const res = toggleInArray(state.followedClubs, id);
      save();
      return res;
    },
    toggleRsvp(id) {
      const res = toggleInArray(state.rsvps, id);
      save();
      return res;
    },

    /* Buy & Sell Marketplace */
    allMarketItems() {
      const deleted = new Set(state.deletedMarketIds);
      return [...state.customMarket, ...D.marketItems]
        .filter((item) => !deleted.has(item.id))
        .map((item) => ({ ...item, sold: state.marketSold[item.id] ?? Boolean(item.sold) }));
    },
    addMarketItem(item) {
      state.customMarket.unshift({
        ...item,
        id: newId("mc"),
        date: plan.todayIso(),
        sold: false,
        isMine: true
      });
      return save();
    },
    toggleMarketSold(id) {
      const now = this.allMarketItems().find((x) => x.id === id).sold;
      state.marketSold[id] = !now;
      save();
      return !now;
    },
    deleteMarketItem(id) {
      state.customMarket = state.customMarket.filter((x) => x.id !== id);
      if (!state.deletedMarketIds.includes(id)) state.deletedMarketIds.push(id);
      save();
    },

    /* Lost & Found */
    allLostFound() {
      const deleted = new Set(state.deletedLfIds);
      return [...state.customLostFound, ...D.lostFoundItems]
        .filter((item) => !deleted.has(item.id))
        .map((item) => ({ ...item, resolved: state.lfResolved[item.id] ?? Boolean(item.resolved) }));
    },
    addLostFound(item) {
      state.customLostFound.unshift({
        ...item,
        id: newId("lfc"),
        date: plan.todayIso(),
        resolved: false,
        isMine: true
      });
      return save();
    },
    toggleLfResolved(id) {
      const now = this.allLostFound().find((x) => x.id === id).resolved;
      state.lfResolved[id] = !now;
      save();
      return !now;
    },
    deleteLfItem(id) {
      state.customLostFound = state.customLostFound.filter((x) => x.id !== id);
      if (!state.deletedLfIds.includes(id)) state.deletedLfIds.push(id);
      save();
    },

    /* Mess & Hostel Issues */
    allHostelIssues() {
      const up = new Set(state.upvotedIssueIds);
      return [...state.customIssues, ...D.hostelIssues].map((item) => ({
        ...item,
        upvoted: up.has(item.id),
        votes: (item.upvotes || 0) + (up.has(item.id) ? 1 : 0),
        status: this.issueStatus(item)
      }));
    },
    addHostelIssue(issue) {
      state.customIssues.unshift({
        ...issue,
        id: newId("hic"),
        date: plan.todayIso(),
        status: "Open",
        upvotes: 1,
        isMine: true
      });
      return save();
    },
    toggleIssueUpvote(id) {
      const res = toggleInArray(state.upvotedIssueIds, id);
      save();
      return res;
    },
    issueStatus(item) {
      const override = state.issueResolved[item.id];
      if (override === undefined) return item.status;
      if (override) return "Resolved";
      return item.status === "Resolved" ? "Open" : item.status;
    },
    toggleIssueResolved(id) {
      const now = this.allHostelIssues().find((x) => x.id === id).status === "Resolved";
      state.issueResolved[id] = !now;
      save();
      return !now;
    },

    /* Placements Info */
    allPlacements() {
      return [...state.customPlacements, ...D.placements];
    },
    addPlacement(item) {
      state.customPlacements.unshift({ ...item, id: newId("plc") });
      return save();
    },
    toggleAppliedPlacement(id) {
      const res = toggleInArray(state.appliedPlacements, id);
      save();
      return res;
    },

    /* Internship Info */
    allInternships() {
      return [...state.customInternships, ...D.internships];
    },
    addInternship(item) {
      state.customInternships.unshift({ ...item, id: newId("inc") });
      return save();
    },
    toggleSavedInternship(id) {
      const res = toggleInArray(state.savedInternships, id);
      save();
      return res;
    },

    /* External IIT / IIM / NIT Event Invites */
    allExternalEvents() {
      return [...state.customExternal, ...D.externalEvents];
    },
    addExternalEvent(item) {
      state.customExternal.unshift({ ...item, id: newId("exc") });
      return save();
    },
    toggleSavedExternal(id) {
      const res = toggleInArray(state.savedExternal, id);
      save();
      return res;
    }
  };
})();
