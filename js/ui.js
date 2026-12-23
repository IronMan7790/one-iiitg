/* =========================================================
   OneIIITG — Shared UI Helpers (escaping, dates, modal, toast)
   ========================================================= */

window.OneIIITG = window.OneIIITG || {};

(function () {
  function esc(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDateShort(iso) {
    if (!iso) return "";
    const [y, m, d] = iso.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString("en-IN", { day: "2-digit", month: "short" });
  }

  function formatDateFull(iso) {
    if (!iso) return "";
    const [y, m, d] = iso.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    return dt.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" });
  }

  function dateParts(iso) {
    const [y, m, d] = iso.split("-").map(Number);
    const dt = new Date(y, m - 1, d);
    return {
      day: String(d).padStart(2, "0"),
      mon: dt.toLocaleDateString("en-IN", { month: "short" }).toUpperCase(),
      year: y
    };
  }

  function badgeClassForCategory(cat) {
    const c = String(cat || "").toLowerCase();
    if (c === "urgent" || c === "fest") return "badge-danger";
    if (c === "exam") return "badge-warn";
    if (c === "gymkhana" || c === "cultural") return "badge-warn";
    if (c === "sports" || c === "welfare") return "badge-ok";
    if (c === "placement" || c === "technical") return "badge-accent";
    return "badge-info";
  }

  function initials(name) {
    return String(name || "IG")
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((p) => p[0] || "")
      .join("")
      .toUpperCase();
  }

  function calcAttendanceAdvice(attended, total, target = 75) {
    if (total === 0) return { pct: 100, ok: true, msg: "No classes logged yet." };
    const pct = (attended / total) * 100;
    const t = target / 100;
    if (pct >= target) {
      const canMiss = Math.floor(attended / t - total);
      return {
        pct,
        ok: true,
        msg: canMiss > 0 ? `Can miss ${canMiss} next class${canMiss === 1 ? "" : "es"}` : "Right on the 75% line"
      };
    }
    const need = Math.ceil((t * total - attended) / (1 - t));
    return {
      pct,
      ok: false,
      msg: `Attend next ${need} class${need === 1 ? "" : "es"} to hit 75%`
    };
  }

  // Toast helper
  function toast(message) {
    const region = document.getElementById("toast-region");
    if (!region) return;
    const el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    region.appendChild(el);
    setTimeout(() => el.remove(), Math.max(2600, message.length * 60));
  }

  // Modal helper
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalEyebrow = document.getElementById("modal-eyebrow");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalFooter = document.getElementById("modal-footer");
  const modalCloseBtn = document.getElementById("modal-close");

  let returnFocusTo = null;

  function closeModal() {
    if (!modalBackdrop || modalBackdrop.hidden) return;
    modalBackdrop.hidden = true;
    if (returnFocusTo && returnFocusTo.isConnected) returnFocusTo.focus();
    returnFocusTo = null;
  }

  function openModal({ eyebrow = "", title = "", body = "", footer = "" }) {
    if (!modalBackdrop) return;
    if (modalBackdrop.hidden) returnFocusTo = document.activeElement;
    modalEyebrow.textContent = eyebrow;
    modalTitle.textContent = title;
    modalBody.innerHTML = body;
    modalFooter.innerHTML = footer;
    modalFooter.hidden = !footer;
    modalBackdrop.hidden = false;
    modalBody.scrollTop = 0;
    (modalBody.querySelector("input:not([type=file]), select, textarea") || modalCloseBtn).focus();
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("mousedown", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
    modalBackdrop.addEventListener("submit", (e) => e.preventDefault());
    modalBackdrop.addEventListener("keydown", (e) => {
      // Enter in a text box presses the main button
      if (e.key === "Enter" && e.target.matches("input:not([type=file]):not([type=checkbox])")) {
        const primary = modalFooter.querySelector("button.btn-primary");
        if (primary) {
          e.preventDefault();
          primary.click();
        }
      }
      // Keep Tab inside the dialog
      if (e.key === "Tab") {
        const items = [...modalBackdrop.querySelectorAll("a[href], button, input, select, textarea")].filter((el) => !el.disabled && el.offsetParent);
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    });
  }

  function confirmModal({ title, text, action, onConfirm }) {
    openModal({
      title,
      body: `<p>${esc(text)}</p>`,
      footer: `<button type="button" class="btn" id="cf-no">Cancel</button><button type="button" class="btn btn-primary" id="cf-yes">${esc(action)}</button>`
    });
    document.getElementById("cf-no").onclick = closeModal;
    document.getElementById("cf-yes").onclick = () => {
      closeModal();
      onConfirm();
    };
    document.getElementById("cf-no").focus();
  }

  function copyText(text) {
    const done = () => toast(`Copied: ${text}`);
    const fallback = () => {
      const el = document.createElement("textarea");
      el.value = text;
      document.body.appendChild(el);
      el.select();
      const ok = document.execCommand("copy");
      el.remove();
      if (ok) done();
      else toast(text);
    };
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(text).then(done, fallback);
    else fallback();
  }

  function contactModal({ title, name, contact, about }) {
    const isEmail = /^[^\s@]+@[^\s@]+$/.test(contact);
    openModal({
      eyebrow: "Contact",
      title,
      body: `<div class="kv-list">
          <div class="kv-row"><span class="kv-key">Name</span><span class="kv-val">${esc(name)}</span></div>
          <div class="kv-row"><span class="kv-key">Reach at</span><span class="kv-val">${esc(contact)}</span></div>
        </div>
        <p class="text-sm muted">Sample contact. Messages to this address go nowhere.</p>`,
      footer: `<button type="button" class="btn" id="ct-copy">Copy contact</button>
        ${isEmail ? `<a class="btn btn-primary" href="mailto:${encodeURIComponent(contact)}?subject=${encodeURIComponent("OneIIITG: " + about)}">Write email</a>` : ""}`
    });
    document.getElementById("ct-copy").onclick = () => copyText(contact);
  }

  function download(filename, text, type = "text/plain") {
    const url = URL.createObjectURL(new Blob([text], { type: `${type};charset=utf-8` }));
    const a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }

  // Views redraw by replacing HTML. This puts keyboard focus (and the text cursor) back.
  function keepFocus(root, redraw) {
    const el = document.activeElement;
    let selector = null;
    let caret = null;
    if (el && root.contains(el)) {
      const data = [...el.attributes].filter((a) => a.name.startsWith("data-"));
      if (el.id) selector = "#" + CSS.escape(el.id);
      else if (data.length) selector = data.map((a) => `[${a.name}="${CSS.escape(a.value)}"]`).join("");
      if (el.matches("input[type=search], input[type=text]")) caret = el.selectionStart;
    }
    redraw();
    const next = selector && root.querySelector(selector);
    if (next) {
      next.focus({ preventScroll: true });
      if (caret !== null) next.setSelectionRange(caret, caret);
    }
  }

  // Visual cover presets for seeded items & events (zero broken external links!)
  const COVER_PRESETS = {
    cycle:      { bg: "linear-gradient(135deg,#0f4c81 0%,#1d70b8 100%)", glyph: "🚲", tag: "CYCLE" },
    "books & study": { bg: "linear-gradient(135deg,#262262 0%,#4f46e5 100%)", glyph: "📚", tag: "STUDY" },
    electronics:{ bg: "linear-gradient(135deg,#111827 0%,#334155 100%)", glyph: "🔌", tag: "TECH" },
    "hostel essentials": { bg: "linear-gradient(135deg,#0f766e 0%,#14b8a6 100%)", glyph: "🛋️", tag: "HOSTEL" },
    lost:       { bg: "linear-gradient(135deg,#991b1b 0%,#dc2626 100%)", glyph: "🔎", tag: "LOST ITEM" },
    found:      { bg: "linear-gradient(135deg,#065f46 0%,#10b981 100%)", glyph: "✓", tag: "FOUND ITEM" },
    hackathon:  { bg: "linear-gradient(135deg,#1e1b4b 0%,#4338ca 100%)", glyph: "⚡", tag: "HACKATHON" },
    "case comp":{ bg: "linear-gradient(135deg,#7c2d12 0%,#ea580c 100%)", glyph: "📊", tag: "CASE COMP" },
    "tech fest":{ bg: "linear-gradient(135deg,#043786 0%,#008dab 100%)", glyph: "🚀", tag: "TECH FEST" },
    workshop:   { bg: "linear-gradient(135deg,#1f2937 0%,#059669 100%)", glyph: "🛠️", tag: "WORKSHOP" },
    fest:       { bg: "linear-gradient(135deg,#9a3412 0%,#f59e0b 100%)", glyph: "🎉", tag: "CAMPUS FEST" },
    technical:  { bg: "linear-gradient(135deg,#0c2340 0%,#2563eb 100%)", glyph: "💻", tag: "TECHNICAL" },
    cultural:   { bg: "linear-gradient(135deg,#831843 0%,#db2777 100%)", glyph: "🎭", tag: "CULTURAL" },
    sports:     { bg: "linear-gradient(135deg,#14532d 0%,#16a34a 100%)", glyph: "🏆", tag: "SPORTS" },
    welfare:    { bg: "linear-gradient(135deg,#115e59 0%,#2dd4bf 100%)", glyph: "🤝", tag: "WELFARE" },
    academic:   { bg: "linear-gradient(135deg,#1e3a8a 0%,#3b82f6 100%)", glyph: "🎓", tag: "ACADEMIC" },
    exam:       { bg: "linear-gradient(135deg,#374151 0%,#111827 100%)", glyph: "📝", tag: "EXAM" },
    other:      { bg: "linear-gradient(135deg,#334155 0%,#475569 100%)", glyph: "📦", tag: "CAMPUS" }
  };

  function getCoverPreset(key) {
    const k = String(key || "other").toLowerCase();
    return COVER_PRESETS[k] || COVER_PRESETS.other;
  }

  function mediaCardHtml({ image = "", category = "other", title = "", tag = "" }) {
    const safeTitle = esc(title);
    const p = getCoverPreset(category);
    const label = esc(tag || p.tag);
    if (image) {
      return `
        <div class="sp-media" data-zoom-img="${esc(image)}" data-zoom-title="${safeTitle}" role="button" tabindex="0" title="Click to preview photo">
          <img class="sp-media-img" src="${esc(image)}" alt="${safeTitle}" loading="lazy" />
          <span class="sp-media-zoom">View ↗</span>
        </div>
      `;
    }
    return `
      <div class="sp-media" data-zoom-cat="${esc(category)}" data-zoom-title="${safeTitle}" data-zoom-tag="${label}" role="button" tabindex="0" title="Click to expand poster">
        <div class="sp-media-cover" style="background:${p.bg};">
          <div style="display:flex;justify-content:space-between;align-items:flex-start;">
            <span class="sp-media-kicker">${label}</span>
            <span class="sp-media-glyph" aria-hidden="true">${p.glyph}</span>
          </div>
          <div class="sp-media-caption">${safeTitle}</div>
        </div>
        <span class="sp-media-zoom">Preview ↗</span>
      </div>
    `;
  }

  function mediaThumbHtml({ image = "", category = "other", title = "" }) {
    if (image) {
      return `<div class="sp-thumb"><img src="${esc(image)}" alt="${esc(title)}" loading="lazy" /></div>`;
    }
    const p = getCoverPreset(category);
    return `<div class="sp-thumb" style="background:${p.bg};" aria-hidden="true">${p.glyph}</div>`;
  }

  function openLightbox({ image = "", category = "other", title = "", tag = "" }) {
    if (image) {
      openModal({
        eyebrow: tag || "Photo Preview",
        title: title || "Uploaded Photo",
        body: `<img src="${esc(image)}" alt="${esc(title)}" style="width:100%;max-height:68vh;object-fit:contain;border-radius:4px;border:1px solid var(--border);" />`
      });
      return;
    }
    const p = getCoverPreset(category);
    openModal({
      eyebrow: tag || p.tag,
      title: title || "Preview",
      body: `
        <div class="sp-media-cover" style="background:${p.bg};min-height:240px;border-radius:6px;padding:24px;">
          <div style="display:flex;justify-content:space-between;align-items:center;">
            <span class="sp-media-kicker" style="font-size:0.75rem;">${esc(tag || p.tag)}</span>
            <span style="font-size:3rem;" aria-hidden="true">${p.glyph}</span>
          </div>
          <div style="font-size:1.35rem;font-weight:700;line-height:1.25;">${esc(title)}</div>
        </div>
        <p class="text-xs muted">Tip: When posting an item or event, upload a real photo or paste an image link to replace this cover card.</p>
      `
    });
  }

  function bindMediaZoom(scopeEl) {
    if (!scopeEl) return;
    scopeEl.querySelectorAll("[data-zoom-img], [data-zoom-cat]").forEach((el) => {
      const open = () =>
        openLightbox({
          image: el.getAttribute("data-zoom-img") || "",
          category: el.getAttribute("data-zoom-cat") || "other",
          title: el.getAttribute("data-zoom-title") || "",
          tag: el.getAttribute("data-zoom-tag") || ""
        });
      el.addEventListener("click", (e) => {
        e.stopPropagation();
        open();
      });
      el.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          open();
        }
      });
    });
  }

  // Reusable image picker HTML + canvas compression (keeps localStorage lean)
  function imagePickerHtml(prefix = "img") {
    return `
      <div class="field span-2">
        <label for="${prefix}-file">Picture (Upload Photo or Paste URL)</label>
        <div class="sp-upload-box">
          <div class="sp-upload-row">
            <input type="file" id="${prefix}-file" accept="image/*" style="font-size:0.78rem;flex:1;min-width:180px;" />
            <button type="button" class="btn btn-xs" id="${prefix}-clear" hidden>Remove</button>
          </div>
          <input type="url" class="input" id="${prefix}-url" placeholder="Or paste an image URL (https://…)" />
          <img id="${prefix}-preview" class="sp-upload-preview" alt="Selected preview" hidden />
        </div>
      </div>
    `;
  }

  function bindImagePicker(prefix, onChange) {
    const fileEl = document.getElementById(`${prefix}-file`);
    const urlEl = document.getElementById(`${prefix}-url`);
    const prevEl = document.getElementById(`${prefix}-preview`);
    const clearEl = document.getElementById(`${prefix}-clear`);

    function setPreview(src) {
      if (src) {
        prevEl.src = src;
        prevEl.hidden = false;
        clearEl.hidden = false;
      } else {
        prevEl.removeAttribute("src");
        prevEl.hidden = true;
        clearEl.hidden = true;
      }
      onChange(src || "");
    }

    if (fileEl) {
      fileEl.addEventListener("change", () => {
        const file = fileEl.files && fileEl.files[0];
        if (!file) return;
        const reader = new FileReader();
        reader.onload = () => {
          const img = new Image();
          img.onload = () => {
            const maxW = 720;
            const scale = img.width > maxW ? maxW / img.width : 1;
            const canvas = document.createElement("canvas");
            canvas.width = Math.round(img.width * scale);
            canvas.height = Math.round(img.height * scale);
            const ctx = canvas.getContext("2d");
            ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
            try {
              setPreview(canvas.toDataURL("image/jpeg", 0.72));
            } catch {
              setPreview(reader.result);
            }
          };
          img.onerror = () => toast("Could not load selected image.");
          img.src = reader.result;
        };
        reader.readAsDataURL(file);
      });
    }

    if (urlEl) {
      urlEl.addEventListener("input", () => {
        const v = urlEl.value.trim();
        if (/^https?:\/\//i.test(v)) setPreview(v);
        else if (!v && (!fileEl || !fileEl.files.length)) setPreview("");
      });
    }

    if (clearEl) {
      clearEl.addEventListener("click", () => {
        if (fileEl) fileEl.value = "";
        if (urlEl) urlEl.value = "";
        setPreview("");
      });
    }
  }

  window.OneIIITG.ui = {
    esc,
    formatDateShort,
    formatDateFull,
    dateParts,
    badgeClassForCategory,
    initials,
    calcAttendanceAdvice,
    toast,
    openModal,
    closeModal,
    confirmModal,
    contactModal,
    copyText,
    download,
    keepFocus,
    mediaCardHtml,
    mediaThumbHtml,
    openLightbox,
    bindMediaZoom,
    imagePickerHtml,
    bindImagePicker
  };
})();
