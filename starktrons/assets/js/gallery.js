// Gallery + traits, driven by the real collection metadata
// exported to assets/data/gallery.json and assets/data/rarity.json.
(function () {
  const grid = document.getElementById("galleryGrid");
  const emptyMsg = document.getElementById("galleryEmpty");
  const filtersEl = document.getElementById("casingFilters");
  const searchEl = document.getElementById("gallerySearch");
  const modal = document.getElementById("traitModal");
  if (!grid) return;

  let items = [];
  let activeCasing = "All";

  const casingOf = (item) => {
    const a = item.attributes.find((x) => x.trait_type === "Casing");
    return a ? a.value : "";
  };

  function render() {
    const q = (searchEl.value || "").replace(/\D/g, "");
    const visible = items.filter((item) => {
      const casingOk = activeCasing === "All" || casingOf(item) === activeCasing;
      const searchOk = !q || String(item.id) === q || String(item.id).padStart(4, "0").includes(q);
      return casingOk && searchOk;
    });
    grid.innerHTML = "";
    visible.forEach((item) => {
      const card = document.createElement("button");
      card.type = "button";
      card.className = "nft-card";
      card.setAttribute("aria-label", "View traits of " + item.name);
      card.innerHTML =
        '<img loading="lazy" src="' + item.image + '" alt="' + item.name + ' — retro terminal NFT, ' + casingOf(item) + ' casing">' +
        '<span class="nft-meta"><span>' + item.name + '</span><span>' + casingOf(item) + "</span></span>";
      card.addEventListener("click", () => openModal(item));
      grid.appendChild(card);
    });
    emptyMsg.hidden = visible.length > 0;
  }

  function buildFilters() {
    const casings = ["All", ...new Set(items.map(casingOf))];
    filtersEl.innerHTML = "";
    casings.forEach((c) => {
      const b = document.createElement("button");
      b.type = "button";
      b.className = "filter-btn" + (c === activeCasing ? " active" : "");
      b.textContent = c;
      b.addEventListener("click", () => {
        activeCasing = c;
        filtersEl.querySelectorAll(".filter-btn").forEach((x) => x.classList.toggle("active", x.textContent === c));
        render();
      });
      filtersEl.appendChild(b);
    });
  }

  function openModal(item) {
    document.getElementById("modalImg").src = item.image;
    document.getElementById("modalImg").alt = item.name + " — full artwork";
    document.getElementById("modalTitle").textContent = item.name;
    const list = document.getElementById("modalTraits");
    list.innerHTML = "";
    item.attributes.forEach((a) => {
      const li = document.createElement("li");
      li.innerHTML = "<span>" + a.trait_type + "</span><span>" + a.value + "</span>";
      list.appendChild(li);
    });
    modal.hidden = false;
    document.body.style.overflow = "hidden";
  }
  function closeModal() {
    modal.hidden = true;
    document.body.style.overflow = "";
  }
  document.getElementById("modalClose").addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => { if (e.target === modal) closeModal(); });
  document.addEventListener("keydown", (e) => { if (e.key === "Escape" && !modal.hidden) closeModal(); });
  searchEl.addEventListener("input", render);

  fetch("assets/data/gallery.json")
    .then((r) => r.json())
    .then((data) => { items = data; buildFilters(); render(); })
    .catch(() => { emptyMsg.hidden = false; emptyMsg.textContent = "Gallery failed to load — please refresh."; });

  // Traits & rarity
  const traitsGrid = document.getElementById("traitsGrid");
  if (traitsGrid) {
    fetch("assets/data/rarity.json")
      .then((r) => r.json())
      .then((rarity) => {
        Object.entries(rarity).forEach(([type, values]) => {
          const group = document.createElement("article");
          group.className = "trait-group";
          let html = "<h3>" + type.toUpperCase() + "</h3>";
          const max = Math.max(...values.map((v) => v.pct));
          values.slice(0, 8).forEach((v) => {
            html += '<div class="trait-row"><span>' + v.value + '</span><span class="pct">' + v.count + " · " + v.pct + '%</span>' +
              '<span class="bar"><i style="width:' + Math.round((v.pct / max) * 100) + '%"></i></span></div>';
          });
          if (values.length > 8) html += '<p class="pct" style="color:var(--muted)">+ ' + (values.length - 8) + " more variants in the full metadata</p>";
          group.innerHTML = html;
          traitsGrid.appendChild(group);
        });
      })
      .catch(() => {});
  }
})();
