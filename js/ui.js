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
    setTimeout(() => {
      el.remove();
    }, 2600);
  }

  // Modal helper
  const modalBackdrop = document.getElementById("modal-backdrop");
  const modalEyebrow = document.getElementById("modal-eyebrow");
  const modalTitle = document.getElementById("modal-title");
  const modalBody = document.getElementById("modal-body");
  const modalFooter = document.getElementById("modal-footer");
  const modalCloseBtn = document.getElementById("modal-close");

  function closeModal() {
    if (modalBackdrop) modalBackdrop.hidden = true;
  }

  function openModal({ eyebrow = "", title = "", body = "", footer = "" }) {
    if (!modalBackdrop) return;
    modalEyebrow.textContent = eyebrow;
    modalTitle.textContent = title;
    modalBody.innerHTML = body;
    if (footer) {
      modalFooter.innerHTML = footer;
      modalFooter.hidden = false;
    } else {
      modalFooter.innerHTML = "";
      modalFooter.hidden = true;
    }
    modalBackdrop.hidden = false;
    modalCloseBtn.focus();
  }

  if (modalCloseBtn) modalCloseBtn.addEventListener("click", closeModal);
  if (modalBackdrop) {
    modalBackdrop.addEventListener("click", (e) => {
      if (e.target === modalBackdrop) closeModal();
    });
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
    closeModal
  };
})();
