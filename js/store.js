/* =========================================================
   OneIIITG — LocalStorage State Manager
   All edits (profile, attendance, read/saved notices, RSVPs,
   followed clubs, SGPA grades, theme) stay in your browser.
   ========================================================= */

window.OneIIITG = window.OneIIITG || {};

(function () {
  const STORAGE_KEY = "oneiiitg_state_v1";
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
      rsvps: ["e-2", "e-8"]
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
      const idx = state.bookmarkedNotices.indexOf(id);
      if (idx >= 0) state.bookmarkedNotices.splice(idx, 1);
      else state.bookmarkedNotices.push(id);
      save();
      return idx < 0;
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
    toggleFollowClub(id) {
      const idx = state.followedClubs.indexOf(id);
      if (idx >= 0) state.followedClubs.splice(idx, 1);
      else state.followedClubs.push(id);
      save();
      return idx < 0;
    },
    toggleRsvp(id) {
      const idx = state.rsvps.indexOf(id);
      if (idx >= 0) state.rsvps.splice(idx, 1);
      else state.rsvps.push(id);
      save();
      return idx < 0;
    },
    unreadCount() {
      const readSet = new Set(state.readNotices);
      return this.allNotices().filter((n) => !readSet.has(n.id)).length;
    }
  };
})();
