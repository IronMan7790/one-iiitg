/* =========================================================
   OneIIITG — Study library: past papers, notes and requests
   ========================================================= */

window.OneIIITG = window.OneIIITG || {};
window.OneIIITG.views = window.OneIIITG.views || {};

(function () {
  const D = window.OneIIITG.DATA;
  const store = window.OneIIITG.store;
  const ui = window.OneIIITG.ui;
  const plan = window.OneIIITG.plan;
  const esc = ui.esc;

  const TYPES = ["Mid-Sem", "End-Sem", "Quiz", "Notes", "Assignment"];
  const PILL = { "Mid-Sem": "sp-pill-amber", "End-Sem": "sp-pill-red", Quiz: "sp-pill-purple", Notes: "sp-pill-green", Assignment: "sp-pill-blue" };
  const PAGE = 12;

  // Text of the sample document, used by both the preview and the download
  function sampleDoc(item) {
    const c = plan.findCourse(item.code);
    if (item.type === "Notes") {
      return { meta: "Sample notes", lines: c.topics.map((t, i) => `${i + 1}. ${t}: definition, one worked example, and common mistakes.`) };
    }
    const [mins, max] = { "End-Sem": [180, 50], "Mid-Sem": [120, 30] }[item.type] || [45, 10];
    return window.OneIIITG.exams.paper(c, { type: item.type, mins, max });
  }

  function openPreview(item) {
    const c = plan.findCourse(item.code);
    const doc = sampleDoc(item);
    const heading = `${item.code} ${c.name}`;
    ui.openModal({
      eyebrow: `${item.type} · ${item.year} · shared by ${item.by}`,
      title: item.title,
      body: `<div class="paper"><p class="paper-tag">SAMPLE, NOT A REAL PAPER</p><h3>${esc(heading)}</h3><p>${esc(doc.meta)}</p>${doc.lines.map((l) => `<p>${esc(l)}</p>`).join("")}</div>`,
      footer: `<a class="btn" href="#/library?code=${item.code}">More from ${item.code}</a><button type="button" class="btn btn-primary" id="lb-dl">Download</button>`
    });
    document.getElementById("lb-dl").onclick = () => {
      ui.download(`${item.code}-${item.type}-${item.year}-sample.txt`, ["SAMPLE, NOT A REAL PAPER", "", heading, `${item.type} ${item.year}`, doc.meta, "", ...doc.lines, ""].join("\r\n"));
      ui.toast("Downloaded the sample file.");
    };
  }

  const courseOptions = (selected) => {
    const mine = store.courses();
    const opt = (c) => `<option value="${c.code}" ${c.code === selected ? "selected" : ""}>${c.code} ${esc(c.name)}</option>`;
    return `<optgroup label="My courses">${mine.map(opt).join("")}</optgroup><optgroup label="Other courses">${D.catalog.filter((c) => !mine.includes(c)).map(opt).join("")}</optgroup>`;
  };

  function renderLibrary(root, params) {
    let tab = params.get("tab") === "requests" ? "requests" : "files";
    let query = params.get("open") ? "" : params.get("q") || "";
    let code = plan.findCourse(params.get("code")) ? params.get("code") : "mine";
    let type = "All";
    let year = "All";
    let sort = "votes";
    let onlySaved = false;
    let shown = PAGE;

    function openUpload() {
      ui.openModal({
        title: "Share a paper or notes",
        body: `
          <form class="form-grid">
            <div class="field span-2"><label for="up-course">Course</label><select class="select" id="up-course">${courseOptions(code)}</select></div>
            <div class="field"><label for="up-type">Type</label><select class="select" id="up-type">${TYPES.map((t) => `<option>${t}</option>`).join("")}</select></div>
            <div class="field"><label for="up-year">Year</label><select class="select" id="up-year">${[0, 1, 2, 3].map((n) => `<option>${new Date().getFullYear() - n}</option>`).join("")}</select></div>
            <div class="field span-2"><label for="up-title">Title</label><input type="text" class="input" id="up-title" placeholder="e.g., Mid-Sem paper with solutions" /></div>
            <div class="field span-2"><label for="up-file">File</label><input type="file" id="up-file" accept=".pdf,image/*,.doc,.docx,.ppt,.pptx" /><p class="text-xs muted">In this demo the file stays on your device. Only its details are listed.</p></div>
          </form>`,
        footer: `<button type="button" class="btn" id="up-cancel">Cancel</button><button type="button" class="btn btn-primary" id="up-go">Share</button>`
      });
      const val = (id) => document.getElementById(id).value.trim();
      const file = document.getElementById("up-file");
      file.onchange = () => {
        const title = document.getElementById("up-title");
        if (file.files[0] && !title.value) title.value = file.files[0].name.replace(/\.\w+$/, "").replace(/[_-]+/g, " ");
      };
      document.getElementById("up-cancel").onclick = ui.closeModal;
      document.getElementById("up-go").onclick = () => {
        if (!val("up-title")) return ui.toast("Give it a title so others can find it.");
        if (!store.addLibraryItem({ code: val("up-course"), type: val("up-type"), year: Number(val("up-year")), title: val("up-title") })) return;
        code = val("up-course");
        type = year = "All";
        query = "";
        sort = "new";
        onlySaved = false;
        tab = "files";
        ui.closeModal();
        ui.toast("Shared. Thanks for helping others.");
        draw();
      };
    }

    function openRequest() {
      ui.openModal({
        title: "Ask for a paper or notes",
        body: `<form class="form-grid">
            <div class="field span-2"><label for="rq-course">Course</label><select class="select" id="rq-course">${courseOptions(code)}</select></div>
            <div class="field span-2"><label for="rq-text">What do you need?</label><input type="text" class="input" id="rq-text" placeholder="e.g., Quiz 2 paper from last year" /></div>
          </form>`,
        footer: `<button type="button" class="btn" id="rq-cancel">Cancel</button><button type="button" class="btn btn-primary" id="rq-go">Post request</button>`
      });
      document.getElementById("rq-cancel").onclick = ui.closeModal;
      document.getElementById("rq-go").onclick = () => {
        const text = document.getElementById("rq-text").value.trim();
        if (!text) return ui.toast("Write what you need.");
        if (!store.addRequest({ code: document.getElementById("rq-course").value, text })) return;
        tab = "requests";
        ui.closeModal();
        ui.toast("Request posted.");
        draw();
      };
    }

    function filtered() {
      const words = query.toLowerCase().split(/\s+/).filter(Boolean);
      const mine = new Set(store.courses().map((c) => c.code));
      const saved = store.get().savedLibrary;
      return store
        .allLibrary()
        .filter((x) => {
          // Typing a search looks through every course unless one is picked
          if (code === "mine" ? !words.length && !onlySaved && !mine.has(x.code) : code !== "all" && x.code !== code) return false;
          if (type !== "All" && x.type !== type) return false;
          if (year !== "All" && String(x.year) !== year) return false;
          if (onlySaved && !saved.includes(x.id)) return false;
          const c = plan.findCourse(x.code);
          const hay = `${x.code} ${c.name} ${c.topics.join(" ")} ${x.type} ${x.year} ${x.title}`.toLowerCase();
          return words.every((w) => hay.includes(w));
        })
        .sort((a, b) => (sort === "votes" ? b.votes - a.votes : (b.isMine ? 1 : 0) - (a.isMine ? 1 : 0) || b.year - a.year || b.votes - a.votes));
    }

    function filesHtml() {
      const list = filtered();
      const saved = store.get().savedLibrary;
      const years = [...new Set(store.allLibrary().map((x) => String(x.year)))].sort().reverse();
      return `
        <div class="lib-filters">
          <input type="search" class="input" id="lb-q" aria-label="Search papers and notes" placeholder="Search by course, topic or year" value="${esc(query)}" />
          <select class="select" id="lb-course" aria-label="Course"><option value="mine" ${code === "mine" ? "selected" : ""}>My courses</option><option value="all" ${code === "all" ? "selected" : ""}>All courses</option>${courseOptions(code)}</select>
          <select class="select" id="lb-year" aria-label="Year"><option value="All">Any year</option>${years.map((y) => `<option ${y === year ? "selected" : ""}>${y}</option>`).join("")}</select>
          <select class="select" id="lb-sort" aria-label="Sort by"><option value="votes" ${sort === "votes" ? "selected" : ""}>Most useful</option><option value="new" ${sort === "new" ? "selected" : ""}>Newest</option></select>
        </div>
        <div class="chip-row" style="margin-bottom:14px;">
          ${["All", ...TYPES].map((t) => `<button type="button" class="chip ${type === t ? "is-active" : ""}" aria-pressed="${type === t}" data-lb-type="${t}">${t}</button>`).join("")}
          <button type="button" class="chip ${onlySaved ? "is-active" : ""}" aria-pressed="${onlySaved}" id="lb-saved">★ Saved (${saved.length})</button>
        </div>
        <p class="text-sm muted" role="status" style="margin-bottom:10px;">${list.length} result${list.length === 1 ? "" : "s"}</p>
        ${
          list.length
            ? `<div class="sp-card">${list
                .slice(0, shown)
                .map((x) => {
                  const isSaved = saved.includes(x.id);
                  return `<div class="lib-row">
                    <button type="button" class="vote ${x.voted ? "is-on" : ""}" aria-pressed="${x.voted}" aria-label="Useful, ${x.votes} votes" data-lb-vote="${esc(x.id)}">▲<span>${x.votes}</span></button>
                    <button type="button" class="lib-main" data-lb-open="${esc(x.id)}"><strong class="row-title">${esc(x.title)}</strong><span class="text-xs muted">${x.code} ${esc(plan.findCourse(x.code).name)} · ${x.year} · ${x.isMine ? "shared by you" : esc(x.by)}</span></button>
                    <span class="sp-pill ${PILL[x.type]}">${x.type}</span>
                    <button type="button" class="star-btn ${isSaved ? "is-active" : ""}" aria-pressed="${isSaved}" aria-label="Save ${esc(x.title)}" data-lb-save="${esc(x.id)}">${isSaved ? "★" : "☆"}</button>
                    ${x.isMine ? `<button type="button" class="btn btn-sm btn-danger" data-lb-del="${esc(x.id)}">Delete</button>` : ""}
                  </div>`;
                })
                .join("")}</div>${list.length > shown ? `<button type="button" class="btn" id="lb-more" style="margin-top:12px;">Show ${Math.min(PAGE, list.length - shown)} more</button>` : ""}`
            : `<div class="empty-state"><strong>Nothing found.</strong><span class="text-sm">Try another word, or ask other students for it.</span><button type="button" class="btn btn-sm" id="lb-ask">Ask for it</button></div>`
        }`;
    }

    const requestsHtml = () => `
      <div class="sp-card">${store
        .allRequests()
        .map(
          (r) => `<div class="lib-row">
            <button type="button" class="vote ${r.voted ? "is-on" : ""}" aria-pressed="${r.voted}" aria-label="I need this too, ${r.votes} votes" data-rq-vote="${esc(r.id)}">▲<span>${r.votes}</span></button>
            <div class="lib-main"><strong class="row-title">${esc(r.text)}</strong><span class="text-xs muted">${r.code} ${esc(plan.findCourse(r.code).name)} · ${r.isMine ? "asked by you" : esc(r.by)}</span></div>
            ${r.isMine ? `<button type="button" class="btn btn-sm btn-danger" data-rq-del="${esc(r.id)}">Delete</button>` : `<button type="button" class="btn btn-sm" data-rq-help="${r.code}">I have this</button>`}
          </div>`
        )
        .join("")}</div>`;

    function draw() {
      root.innerHTML = `
        <header class="page-head">
          <div class="page-head-left"><h1 class="page-title">Papers & Notes</h1><p class="page-desc">Past papers, notes and tutorial sheets shared by students. All files here are samples.</p></div>
          <div class="page-actions"><button type="button" class="btn" id="lb-request">Ask for a paper</button><button type="button" class="btn btn-primary" id="lb-upload">Share a file</button></div>
        </header>
        <div class="tabs" role="tablist" aria-label="Library">
          ${[["files", "Files"], ["requests", `Requests (${store.allRequests().length})`]].map(([k, l]) => `<button type="button" role="tab" aria-selected="${tab === k}" class="tab-btn ${tab === k ? "is-active" : ""}" data-lb-tab="${k}">${l}</button>`).join("")}
        </div>
        ${tab === "files" ? filesHtml() : requestsHtml()}`;

      const redraw = () => ui.keepFocus(root, draw);
      const each = (sel, attr, fn) => root.querySelectorAll(sel).forEach((b) => (b.onclick = () => fn(b.getAttribute(attr))));
      const on = (id, ev, fn) => root.querySelector(id) && (root.querySelector(id)[ev] = fn);
      const refilter = (fn) => (e) => {
        fn(e.target.value);
        shown = PAGE;
        redraw();
      };
      on("#lb-upload", "onclick", openUpload);
      on("#lb-request", "onclick", openRequest);
      on("#lb-ask", "onclick", openRequest);
      on("#lb-q", "oninput", refilter((v) => (query = v)));
      on("#lb-course", "onchange", refilter((v) => (code = v)));
      on("#lb-year", "onchange", refilter((v) => (year = v)));
      on("#lb-sort", "onchange", refilter((v) => (sort = v)));
      on("#lb-saved", "onclick", () => ((onlySaved = !onlySaved), (shown = PAGE), redraw()));
      on("#lb-more", "onclick", () => ((shown += PAGE), redraw()));
      each("[data-lb-tab]", "data-lb-tab", (v) => ((tab = v), redraw()));
      each("[data-lb-type]", "data-lb-type", (v) => ((type = v), (shown = PAGE), redraw()));
      each("[data-lb-open]", "data-lb-open", (id) => openPreview(store.allLibrary().find((x) => x.id === id)));
      each("[data-lb-vote]", "data-lb-vote", (id) => (store.toggleLibraryVote(id), redraw()));
      each("[data-lb-save]", "data-lb-save", (id) => (ui.toast(store.toggleLibrarySaved(id) ? "Saved." : "Removed from saved."), redraw()));
      each("[data-lb-del]", "data-lb-del", (id) =>
        ui.confirmModal({ title: "Delete this file?", text: "It will be removed from the library.", action: "Delete", onConfirm: () => (store.deleteLibraryItem(id), ui.toast("Deleted."), draw()) })
      );
      each("[data-rq-vote]", "data-rq-vote", (id) => (store.toggleRequestVote(id), redraw()));
      each("[data-rq-del]", "data-rq-del", (id) => (store.deleteRequest(id), ui.toast("Request deleted."), draw()));
      each("[data-rq-help]", "data-rq-help", (c) => ((code = c), openUpload()));
    }

    draw();
    const target = params.get("open") && store.allLibrary().find((x) => x.id === params.get("open"));
    if (target) openPreview(target);
  }

  window.OneIIITG.views.library = renderLibrary;
})();
