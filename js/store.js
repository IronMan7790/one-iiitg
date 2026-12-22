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

  function buildDefaultState() {
    const attendance = {};
    const grades = [];
    D.courses.forEach((c) => {
      attendance[c.code] = { attended: c.attended, total: c.total };
      grades.push({
        id: "g-" + c.code,
        code: c.code,
        name: c.name,
        credits: c.credits,
        grade: c.defaultGrade
      });
    });

    return {
      theme: "light",
      profile: { ...D.defaultProfile },
      attendance,
      grades,
      readNotices: ["n-6", "n-8"],
      bookmarkedNotices: ["n-1"],
      customNotices: [],
      followedClubs: ["c-prog", "c-gdsc"],
      rsvps: ["e-2", "e-8"],

      // Campus WhatsApp-replacement groups
      customMarket: [],
      soldMarketIds: [],
      deletedMarketIds: [],

      customLostFound: [],
      resolvedLfIds: [],
      deletedLfIds: [],

      customIssues: [],
      upvotedIssueIds: [],
      resolvedIssueIds: [],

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
      return {
        ...base,
        ...parsed,
        profile: { ...base.profile, ...(parsed.profile || {}) },
        attendance: { ...base.attendance, ...(parsed.attendance || {}) }
      };
    } catch {
      return buildDefaultState();
    }
  }

  let state = loadState();
  const listeners = new Set();

  function save() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // Ignore storage quota errors in restricted modes
    }
    listeners.forEach((fn) => fn(state));
  }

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
      save();
    },
    markAttendance(code, deltaAttended, deltaTotal) {
      const cur = state.attendance[code] || { attended: 0, total: 0 };
      const nextTotal = Math.max(0, cur.total + deltaTotal);
      const nextAtt = Math.min(nextTotal, Math.max(0, cur.attended + deltaAttended));
      state.attendance[code] = { attended: nextAtt, total: nextTotal };
      save();
    },
    resetAttendance(code) {
      const src = D.courses.find((c) => c.code === code);
      if (src) {
        state.attendance[code] = { attended: src.attended, total: src.total };
        save();
      }
    },
    setGrades(grades) {
      state.grades = grades;
      save();
    },
    currentCgpa() {
      let semCr = 0;
      let semPts = 0;
      state.grades.forEach((g) => {
        const cr = Number(g.credits) || 0;
        semCr += cr;
        semPts += cr * (D.gradePoints[g.grade] ?? 0);
      });
      const sgpa = semCr > 0 ? semPts / semCr : 0;
      const priorCr = Number(state.profile.priorCredits) || 0;
      const priorCg = Number(state.profile.priorCgpa) || 0;
      return priorCr + semCr > 0 ? (priorCr * priorCg + semCr * sgpa) / (priorCr + semCr) : sgpa;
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
        id: "custom-" + Date.now(),
        pinned: Boolean(notice.pinned),
        attachments: []
      });
      save();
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
      const sold = new Set(state.soldMarketIds);
      return [...state.customMarket, ...D.marketItems]
        .filter((item) => !deleted.has(item.id))
        .map((item) => ({ ...item, sold: Boolean(item.sold || sold.has(item.id)) }));
    },
    addMarketItem(item) {
      state.customMarket.unshift({
        ...item,
        id: "mc-" + Date.now(),
        date: new Date().toISOString().slice(0, 10),
        sold: false,
        isMine: true
      });
      save();
    },
    toggleMarketSold(id) {
      const custom = state.customMarket.find((x) => x.id === id);
      if (custom) {
        custom.sold = !custom.sold;
        save();
        return custom.sold;
      }
      const res = toggleInArray(state.soldMarketIds, id);
      save();
      return res;
    },
    deleteMarketItem(id) {
      state.customMarket = state.customMarket.filter((x) => x.id !== id);
      if (!state.deletedMarketIds.includes(id)) state.deletedMarketIds.push(id);
      save();
    },

    /* Lost & Found */
    allLostFound() {
      const deleted = new Set(state.deletedLfIds);
      const resolved = new Set(state.resolvedLfIds);
      return [...state.customLostFound, ...D.lostFoundItems]
        .filter((item) => !deleted.has(item.id))
        .map((item) => ({ ...item, resolved: Boolean(item.resolved || resolved.has(item.id)) }));
    },
    addLostFound(item) {
      state.customLostFound.unshift({
        ...item,
        id: "lfc-" + Date.now(),
        date: new Date().toISOString().slice(0, 10),
        resolved: false,
        isMine: true
      });
      save();
    },
    toggleLfResolved(id) {
      const custom = state.customLostFound.find((x) => x.id === id);
      if (custom) {
        custom.resolved = !custom.resolved;
        save();
        return custom.resolved;
      }
      const res = toggleInArray(state.resolvedLfIds, id);
      save();
      return res;
    },
    deleteLfItem(id) {
      state.customLostFound = state.customLostFound.filter((x) => x.id !== id);
      if (!state.deletedLfIds.includes(id)) state.deletedLfIds.push(id);
      save();
    },

    /* Mess & Hostel Issues */
    allHostelIssues() {
      const up = new Set(state.upvotedIssueIds);
      const res = new Set(state.resolvedIssueIds);
      return [...state.customIssues, ...D.hostelIssues].map((item) => ({
        ...item,
        upvoted: up.has(item.id),
        votes: (item.upvotes || 0) + (up.has(item.id) ? 1 : 0),
        status: res.has(item.id) ? "Resolved" : item.status
      }));
    },
    addHostelIssue(issue) {
      state.customIssues.unshift({
        ...issue,
        id: "hic-" + Date.now(),
        date: new Date().toISOString().slice(0, 10),
        status: "Open",
        upvotes: 1,
        isMine: true
      });
      save();
    },
    toggleIssueUpvote(id) {
      const res = toggleInArray(state.upvotedIssueIds, id);
      save();
      return res;
    },
    toggleIssueResolved(id) {
      const res = toggleInArray(state.resolvedIssueIds, id);
      save();
      return res;
    },

    /* Placements Info */
    allPlacements() {
      return [...state.customPlacements, ...D.placements];
    },
    addPlacement(item) {
      state.customPlacements.unshift({ ...item, id: "plc-" + Date.now() });
      save();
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
      state.customInternships.unshift({ ...item, id: "inc-" + Date.now() });
      save();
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
      state.customExternal.unshift({ ...item, id: "exc-" + Date.now() });
      save();
    },
    toggleSavedExternal(id) {
      const res = toggleInArray(state.savedExternal, id);
      save();
      return res;
    }
  };
})();
