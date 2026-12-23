/* =========================================================
   OneIIITG — Buy & Sell and Lost & Found
   ========================================================= */

window.OneIIITG = window.OneIIITG || {};
window.OneIIITG.views = window.OneIIITG.views || {};

(function () {
  const store = window.OneIIITG.store;
  const ui = window.OneIIITG.ui;

  /* ---------------------------------------------------------
     BUY & SELL MARKETPLACE
     --------------------------------------------------------- */
  function renderMarket(root) {
    const CATS = ["All", "Cycle", "Books & Study", "Electronics", "Hostel Essentials", "Other"];
    let activeCat = "All";
    let query = "";
    let hideSold = false;

    function openPostModal() {
      const p = store.get().profile;
      let pickedImage = "";
      ui.openModal({
        eyebrow: "Buy & Sell · Campus Marketplace",
        title: "Post an Item for Sale",
        body: `
          <form id="mk-form" class="form-grid">
            ${ui.imagePickerHtml("mk-img")}
            <div class="field span-2">
              <label for="mk-title">Item Title</label>
              <input class="input" id="mk-title" placeholder="e.g., Firefox Cycle, Study Lamp, Drafter" required />
            </div>
            <div class="field">
              <label for="mk-cat">Category</label>
              <select class="select" id="mk-cat">
                ${CATS.filter((c) => c !== "All").map((c) => `<option value="${ui.esc(c)}">${ui.esc(c)}</option>`).join("")}
              </select>
            </div>
            <div class="field">
              <label for="mk-price">Price (₹)</label>
              <input class="input mono" type="number" min="0" id="mk-price" placeholder="1200" required />
            </div>
            <div class="field">
              <label for="mk-cond">Condition</label>
              <select class="select" id="mk-cond">
                <option>Like New</option>
                <option selected>Good</option>
                <option>Used</option>
              </select>
            </div>
            <div class="field">
              <label for="mk-hostel">Pickup Location / Hostel</label>
              <input class="input" id="mk-hostel" value="${ui.esc(p.hostel)}" />
            </div>
            <div class="field span-2">
              <label for="mk-contact">Contact (Email / Phone)</label>
              <input class="input" id="mk-contact" value="${ui.esc(p.email)}" />
            </div>
            <div class="field span-2">
              <label for="mk-desc">Details</label>
              <textarea class="textarea" id="mk-desc" placeholder="Age, accessories included, negotiable?"></textarea>
            </div>
          </form>
        `,
        footer: `
          <button type="button" class="btn" id="mk-cancel">Cancel</button>
          <button type="button" class="btn btn-primary" id="mk-submit">Post Listing</button>
        `
      });

      ui.bindImagePicker("mk-img", (src) => {
        pickedImage = src;
      });
      document.getElementById("mk-cancel").onclick = ui.closeModal;
      document.getElementById("mk-submit").onclick = () => {
        const title = document.getElementById("mk-title").value.trim();
        const price = Number(document.getElementById("mk-price").value);
        if (!title || isNaN(price)) {
          ui.toast("Enter a valid item title and price.");
          return;
        }
        const ok = store.addMarketItem({
          title,
          category: document.getElementById("mk-cat").value,
          price: Math.max(0, price),
          condition: document.getElementById("mk-cond").value,
          hostel: document.getElementById("mk-hostel").value.trim() || "Campus",
          seller: p.name,
          contact: document.getElementById("mk-contact").value.trim() || p.email,
          image: pickedImage,
          desc: document.getElementById("mk-desc").value.trim() || "Posted on OneIIITG Buy & Sell."
        });
        if (!ok) return;
        ui.closeModal();
        ui.toast("Listing posted locally.");
        draw();
      };
    }

    function draw() {
      const items = store.allMarketItems();
      const q = query.trim().toLowerCase();
      const filtered = items.filter((item) => {
        if (activeCat !== "All" && item.category !== activeCat) return false;
        if (hideSold && item.sold) return false;
        if (q && !`${item.title} ${item.category} ${item.desc} ${item.seller} ${item.hostel}`.toLowerCase().includes(q)) return false;
        return true;
      });

      root.innerHTML = `
        <header class="page-head">
          <div class="page-head-left">
            <span class="mono-label">Campus Groups / Buy & Sell</span>
            <h1 class="page-title">Buy & Sell Marketplace</h1>
            <p class="page-desc">Cycles, books, coolers, electronics & hostel essentials—searchable and marked Available or Sold so nothing gets buried in WhatsApp.</p>
          </div>
          <div class="page-actions">
            <button type="button" class="btn btn-primary" id="mk-post-btn">+ Post Item</button>
          </div>
        </header>

        <div class="toolbar">
          <div class="toolbar-search">
            <input type="search" class="input" id="mk-search" placeholder="Search cycle, calculator, CLRS, cooler…" value="${ui.esc(query)}" />
          </div>
          <div class="chip-row">
            <button type="button" class="chip ${hideSold ? "is-active" : ""}" id="mk-hide-sold">Hide Sold</button>
          </div>
        </div>

        <div class="chip-row" style="margin-bottom:14px;">
          ${CATS.map((cat) => {
            const count = cat === "All" ? items.length : items.filter((i) => i.category === cat).length;
            return `<button type="button" class="chip ${activeCat === cat ? "is-active" : ""}" data-mk-cat="${ui.esc(cat)}">${ui.esc(cat)} <span class="chip-count">${count}</span></button>`;
          }).join("")}
        </div>

        ${
          filtered.length
            ? `
              <div class="sp-card-grid">
                ${filtered
                  .map(
                    (item) => `
                    <article class="sp-item-card ${item.sold ? "is-sold" : ""}">
                      ${ui.mediaCardHtml({ image: item.image, category: item.category, title: item.title, tag: item.category })}
                      <div class="sp-item-top">
                        <span class="sp-pill ${item.sold ? "sp-pill-red" : "sp-pill-green"}">${item.sold ? "Sold" : "Available"}</span>
                        ${item.isMine ? `<span class="sp-pill sp-pill-blue">Your post</span>` : ""}
                      </div>
                      <div class="sp-price">₹${Number(item.price).toLocaleString("en-IN")}</div>
                      <h2 class="sp-item-title">${ui.esc(item.title)}</h2>
                      <p class="sp-item-desc">${ui.esc(item.desc)}</p>
                      <div class="sp-item-meta">
                        <span>Condition: <strong>${ui.esc(item.condition)}</strong></span>
                        <span>${ui.esc(item.hostel)}</span>
                        <span>${ui.esc(ui.formatDateShort(item.date))}</span>
                      </div>
                      <div class="sp-item-foot">
                        <button type="button" class="btn btn-xs" data-mk-contact="${ui.esc(item.id)}">Contact Seller</button>
                        <div style="display:flex;gap:4px;">
                          ${item.isMine ? `<button type="button" class="btn btn-xs" data-mk-sold="${ui.esc(item.id)}">${item.sold ? "Reopen" : "Mark Sold"}</button>
                          <button type="button" class="btn btn-xs btn-danger" data-mk-del="${ui.esc(item.id)}">Delete</button>` : ""}
                        </div>
                      </div>
                    </article>
                  `
                  )
                  .join("")}
              </div>
            `
            : `<div class="empty-state"><strong>No marketplace items match.</strong><span class="text-sm">Try clearing filters or post a new listing.</span></div>`
        }
      `;

      const s = root.querySelector("#mk-search");
      s.addEventListener("input", (e) => {
        query = e.target.value;
        const pos = e.target.selectionStart;
        draw();
        const next = root.querySelector("#mk-search");
        if (next) {
          next.focus();
          next.setSelectionRange(pos, pos);
        }
      });

      root.querySelector("#mk-post-btn").onclick = openPostModal;
      root.querySelector("#mk-hide-sold").onclick = () => {
        hideSold = !hideSold;
        draw();
      };
      root.querySelectorAll("[data-mk-cat]").forEach((b) => {
        b.onclick = () => {
          activeCat = b.getAttribute("data-mk-cat");
          draw();
        };
      });
      root.querySelectorAll("[data-mk-contact]").forEach((b) => {
        b.onclick = () => {
          const item = items.find((x) => x.id === b.getAttribute("data-mk-contact"));
          ui.contactModal({ title: item.title, name: item.seller, contact: item.contact, about: item.title });
        };
      });
      root.querySelectorAll("[data-mk-sold]").forEach((b) => {
        b.onclick = () => {
          const sold = store.toggleMarketSold(b.getAttribute("data-mk-sold"));
          ui.toast(sold ? "Marked as Sold." : "Listing reopened.");
          draw();
        };
      });
      root.querySelectorAll("[data-mk-del]").forEach((b) => {
        b.onclick = () => {
          ui.confirmModal({
            title: "Delete this post?",
            text: "It will be removed from this browser. You can't undo this.",
            action: "Delete",
            onConfirm: () => {
              store.deleteMarketItem(b.getAttribute("data-mk-del"));
              ui.toast("Listing deleted.");
              draw();
            }
          });
        };
      });
      ui.bindMediaZoom(root);
    }

    draw();
  }

  /* ---------------------------------------------------------
     LOST & FOUND
     --------------------------------------------------------- */
  function renderLostFound(root) {
    let filterKind = "All";
    let query = "";

    function openReportModal() {
      const p = store.get().profile;
      let pickedImage = "";
      ui.openModal({
        eyebrow: "Campus Groups / Lost & Found",
        title: "Report a Lost or Found Item",
        body: `
          <form class="form-grid">
            ${ui.imagePickerHtml("lf-img")}
            <div class="field">
              <label for="lf-kind">Type</label>
              <select class="select" id="lf-kind">
                <option value="Lost">Lost</option>
                <option value="Found">Found</option>
              </select>
            </div>
            <div class="field">
              <label for="lf-loc">Location</label>
              <input class="input" id="lf-loc" placeholder="e.g., LT-1, Mess Hall, Library" required />
            </div>
            <div class="field span-2">
              <label for="lf-title">Item Name</label>
              <input class="input" id="lf-title" placeholder="e.g., Blue Hydroflask, Room Key, ID Card" required />
            </div>
            <div class="field span-2">
              <label for="lf-contact">How to reach you / Handover desk</label>
              <input class="input" id="lf-contact" value="${ui.esc(p.email)}" />
            </div>
            <div class="field span-2">
              <label for="lf-desc">Identifying Details</label>
              <textarea class="textarea" id="lf-desc" placeholder="Color, stickers, approximate time…"></textarea>
            </div>
          </form>
        `,
        footer: `
          <button type="button" class="btn" id="lf-cancel">Cancel</button>
          <button type="button" class="btn btn-primary" id="lf-submit">Post Report</button>
        `
      });

      ui.bindImagePicker("lf-img", (src) => {
        pickedImage = src;
      });
      document.getElementById("lf-cancel").onclick = ui.closeModal;
      document.getElementById("lf-submit").onclick = () => {
        const title = document.getElementById("lf-title").value.trim();
        if (!title) {
          ui.toast("Enter the item name.");
          return;
        }
        const ok = store.addLostFound({
          kind: document.getElementById("lf-kind").value,
          title,
          location: document.getElementById("lf-loc").value.trim() || "Campus",
          reporter: p.name,
          contact: document.getElementById("lf-contact").value.trim() || p.email,
          image: pickedImage,
          desc: document.getElementById("lf-desc").value.trim() || "Posted via OneIIITG Lost & Found."
        });
        if (!ok) return;
        ui.closeModal();
        ui.toast("Report posted locally.");
        draw();
      };
    }

    function draw() {
      const items = store.allLostFound();
      const q = query.trim().toLowerCase();
      const filtered = items.filter((item) => {
        if (filterKind === "Lost" && item.kind !== "Lost") return false;
        if (filterKind === "Found" && item.kind !== "Found") return false;
        if (filterKind === "Open" && item.resolved) return false;
        if (filterKind === "Returned" && !item.resolved) return false;
        if (q && !`${item.title} ${item.location} ${item.desc} ${item.reporter}`.toLowerCase().includes(q)) return false;
        return true;
      });

      root.innerHTML = `
        <header class="page-head">
          <div class="page-head-left">
            <span class="mono-label">Campus Groups / Lost & Found</span>
            <h1 class="page-title">Lost & Found</h1>
            <p class="page-desc">Track missing ID cards, earphones, bottles, and notebooks by campus location—no scrolling through hundreds of chat replies.</p>
          </div>
          <div class="page-actions">
            <button type="button" class="btn btn-primary" id="lf-report-btn">+ Report Item</button>
          </div>
        </header>

        <div class="toolbar">
          <div class="toolbar-search">
            <input type="search" class="input" id="lf-search" placeholder="Search item, LT-1, Library, Mess…" value="${ui.esc(query)}" />
          </div>
          <div class="chip-row">
            ${["All", "Open", "Lost", "Found", "Returned"]
              .map((k) => `<button type="button" class="chip ${filterKind === k ? "is-active" : ""}" data-lf-k="${k}">${k}</button>`)
              .join("")}
          </div>
        </div>

        ${
          filtered.length
            ? `
              <div class="sp-card-grid-2">
                ${filtered
                  .map(
                    (item) => `
                    <article class="sp-item-card ${item.resolved ? "is-sold" : ""}">
                      ${ui.mediaCardHtml({ image: item.image, category: item.kind, title: item.title, tag: item.kind + " · " + item.location })}
                      <div class="sp-item-top">
                        <div style="display:flex;gap:6px;">
                          <span class="sp-pill ${item.kind === "Lost" ? "sp-pill-red" : "sp-pill-green"}">${ui.esc(item.kind)}</span>
                          ${item.resolved ? `<span class="sp-pill sp-pill-blue">Returned / Resolved</span>` : ""}
                        </div>
                        <span class="mono text-xs muted">${ui.esc(ui.formatDateShort(item.date))}</span>
                      </div>
                      <h2 class="sp-item-title">${ui.esc(item.title)}</h2>
                      <p class="sp-item-desc">${ui.esc(item.desc)}</p>
                      <div class="sp-item-meta">
                        <span>📍 <strong>${ui.esc(item.location)}</strong></span>
                        <span>By ${ui.esc(item.reporter)}</span>
                      </div>
                      <div class="sp-item-foot">
                        <button type="button" class="btn btn-xs" data-lf-contact="${ui.esc(item.id)}">Contact Info</button>
                        <div style="display:flex;gap:4px;">
                          ${item.isMine ? `<button type="button" class="btn btn-xs" data-lf-res="${ui.esc(item.id)}">${item.resolved ? "Reopen" : "Mark Returned"}</button>
                          <button type="button" class="btn btn-xs btn-danger" data-lf-del="${ui.esc(item.id)}">Delete</button>` : ""}
                        </div>
                      </div>
                    </article>
                  `
                  )
                  .join("")}
              </div>
            `
            : `<div class="empty-state"><strong>No Lost & Found items match.</strong></div>`
        }
      `;

      const s = root.querySelector("#lf-search");
      s.addEventListener("input", (e) => {
        query = e.target.value;
        const pos = e.target.selectionStart;
        draw();
        const next = root.querySelector("#lf-search");
        if (next) {
          next.focus();
          next.setSelectionRange(pos, pos);
        }
      });

      root.querySelector("#lf-report-btn").onclick = openReportModal;
      root.querySelectorAll("[data-lf-k]").forEach((b) => {
        b.onclick = () => {
          filterKind = b.getAttribute("data-lf-k");
          draw();
        };
      });
      root.querySelectorAll("[data-lf-contact]").forEach((b) => {
        b.onclick = () => {
          const item = items.find((x) => x.id === b.getAttribute("data-lf-contact"));
          ui.contactModal({ title: item.title, name: item.reporter, contact: item.contact, about: item.title });
        };
      });
      root.querySelectorAll("[data-lf-res]").forEach((b) => {
        b.onclick = () => {
          const done = store.toggleLfResolved(b.getAttribute("data-lf-res"));
          ui.toast(done ? "Marked as Returned / Resolved." : "Item reopened.");
          draw();
        };
      });
      root.querySelectorAll("[data-lf-del]").forEach((b) => {
        b.onclick = () => {
          ui.confirmModal({
            title: "Delete this post?",
            text: "It will be removed from this browser. You can't undo this.",
            action: "Delete",
            onConfirm: () => {
              store.deleteLfItem(b.getAttribute("data-lf-del"));
              ui.toast("Report deleted.");
              draw();
            }
          });
        };
      });
      ui.bindMediaZoom(root);
    }

    draw();
  }

  window.OneIIITG.views.market = renderMarket;
  window.OneIIITG.views.lostfound = renderLostFound;
})();
