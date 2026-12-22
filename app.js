(function () {
  const BAG_KEY = "kesar-tandoor-bag-v1";
  let activeCourse = "all";
  let activeDiets = new Set();
  let query = "";
  let bag = JSON.parse(localStorage.getItem(BAG_KEY) || "{}");

  const ALL_BY_ID = {};
  [...SPECIALS, ...MENU_ITEMS].forEach(item => { ALL_BY_ID[item.id] = item; });

  const tagLabel = t => ({ veg: "Pure Veg", jain: "Jain", vegan: "Vegan", spicy: "Spicy" }[t] || t);
  const fmt = n => `₹${Math.round(Number(n)).toLocaleString("en-IN")}`;
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const fssaiDot = veg => `<span class="fssai ${veg ? "fssai-veg" : "fssai-nonveg"}" title="${veg ? "Vegetarian" : "Non-Vegetarian"}"></span>`;

  function saveBag() {
    localStorage.setItem(BAG_KEY, JSON.stringify(bag));
    const count = Object.values(bag).reduce((a, b) => a + b, 0);
    document.getElementById("bagCount").textContent = count;
    renderBag();
  }

  function addItem(id) {
    bag[id] = (bag[id] || 0) + 1;
    saveBag();
  }

  function renderSpecials() {
    document.getElementById("specialsGrid").innerHTML = SPECIALS.map(sp => `
      <article class="special-card">
        <div class="special-banner" style="background:${sp.gradient}">
          <span>${sp.emoji}</span>
          <span style="font-size:0.72rem;font-family:var(--sans);text-transform:uppercase;letter-spacing:0.1em;opacity:0.9;">Signature</span>
        </div>
        <div class="special-body">
          <div class="special-title-row">
            ${fssaiDot(sp.veg)}
            <h3>${esc(sp.name)}</h3>
          </div>
          <p>${esc(sp.desc)}</p>
          <div class="special-foot">
            <span class="price">${fmt(sp.price)}</span>
            <button class="add-btn" data-add="${sp.id}">+ Add to List</button>
          </div>
        </div>
      </article>
    `).join("");
  }

  function renderMenu() {
    const q = query.trim().toLowerCase();
    const filtered = MENU_ITEMS.filter(item => {
      if (activeCourse !== "all" && item.course !== activeCourse) return false;
      for (const d of activeDiets) {
        if (!item.tags.includes(d)) return false;
      }
      if (q && !(item.name + " " + item.desc).toLowerCase().includes(q)) return false;
      return true;
    });

    document.getElementById("menuEmpty").classList.toggle("hidden", filtered.length > 0);
    document.getElementById("menuGrid").innerHTML = filtered.map(item => `
      <article class="dish-card">
        <div class="dish-top">
          <div class="dish-name-wrap">
            ${fssaiDot(item.veg)}
            <h3 class="dish-title">${esc(item.name)}</h3>
          </div>
          <span class="price">${fmt(item.price)}</span>
        </div>
        <p class="dish-desc">${esc(item.desc)}</p>
        <div class="dish-bottom">
          <div class="tag-list">
            ${item.tags.map(t => `<span class="dtag dtag-${t}">${tagLabel(t)}</span>`).join("")}
          </div>
          <button class="add-btn" data-add="${item.id}">+ Add</button>
        </div>
      </article>
    `).join("");
  }

  function renderBag() {
    const container = document.getElementById("bagItems");
    const entries = Object.entries(bag).filter(([, qty]) => qty > 0);
    if (!entries.length) {
      container.innerHTML = `<p style="color:var(--muted);text-align:center;margin-top:32px;">Your list is empty. Tap <strong>+ Add</strong> on any dish to shortlist it.</p>`;
      document.getElementById("bagTotal").textContent = "₹0";
      document.getElementById("bagGst").textContent = "₹0";
      document.getElementById("bagGrand").textContent = "₹0";
      return;
    }

    let subtotal = 0;
    container.innerHTML = entries.map(([id, qty]) => {
      const item = ALL_BY_ID[id];
      if (!item) return "";
      subtotal += item.price * qty;
      return `
        <div class="bag-row">
          <div>
            <strong style="font-size:0.9rem;">${fssaiDot(item.veg)} ${esc(item.name)}</strong>
            <div style="font-size:0.8rem;color:var(--muted);">${fmt(item.price)} each</div>
          </div>
          <div class="qty-ctrl">
            <button class="qty-btn" data-qty="-1" data-id="${id}">−</button>
            <span>${qty}</span>
            <button class="qty-btn" data-qty="1" data-id="${id}">+</button>
          </div>
        </div>
      `;
    }).join("");
    const gst = subtotal * 0.05;
    document.getElementById("bagTotal").textContent = fmt(subtotal);
    document.getElementById("bagGst").textContent = fmt(gst);
    document.getElementById("bagGrand").textContent = fmt(subtotal + gst);
  }

  document.addEventListener("click", e => {
    const addBtn = e.target.closest("[data-add]");
    if (addBtn) {
      addItem(addBtn.dataset.add);
      addBtn.textContent = "✓ Added";
      setTimeout(() => { addBtn.textContent = addBtn.closest(".special-card") ? "+ Add to List" : "+ Add"; }, 700);
      return;
    }
    const qBtn = e.target.closest("[data-qty]");
    if (qBtn) {
      const id = qBtn.dataset.id;
      const next = (bag[id] || 0) + Number(qBtn.dataset.qty);
      if (next <= 0) delete bag[id];
      else bag[id] = next;
      saveBag();
    }
  });

  document.querySelectorAll(".tab").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      activeCourse = btn.dataset.course;
      renderMenu();
    });
  });

  document.querySelectorAll(".chip").forEach(btn => {
    btn.addEventListener("click", () => {
      const d = btn.dataset.diet;
      if (activeDiets.has(d)) { activeDiets.delete(d); btn.classList.remove("active"); }
      else { activeDiets.add(d); btn.classList.add("active"); }
      renderMenu();
    });
  });

  document.getElementById("menuSearch").addEventListener("input", e => {
    query = e.target.value;
    renderMenu();
  });

  document.getElementById("clearFiltersBtn").addEventListener("click", () => {
    activeCourse = "all";
    activeDiets.clear();
    query = "";
    document.getElementById("menuSearch").value = "";
    document.querySelectorAll(".tab").forEach(b => b.classList.toggle("active", b.dataset.course === "all"));
    document.querySelectorAll(".chip").forEach(b => b.classList.remove("active"));
    renderMenu();
  });

  const backdrop = document.getElementById("bagBackdrop");
  const drawer = document.getElementById("bagDrawer");
  const toggleDrawer = open => {
    backdrop.classList.toggle("hidden", !open);
    drawer.classList.toggle("hidden", !open);
  };
  document.getElementById("openBagBtn").addEventListener("click", () => toggleDrawer(true));
  document.getElementById("closeBagBtn").addEventListener("click", () => toggleDrawer(false));
  backdrop.addEventListener("click", () => toggleDrawer(false));
  document.getElementById("clearBagBtn").addEventListener("click", () => { bag = {}; saveBag(); });

  renderSpecials();
  renderMenu();
  saveBag();
})();
