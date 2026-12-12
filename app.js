(() => {
  const grid = document.querySelector("#story-grid");
  const filters = document.querySelector("#filters");
  const search = document.querySelector("#search");
  const empty = document.querySelector("#empty-state");
  const visibleCount = document.querySelector("#visible-count");
  const dialog = document.querySelector("#story-dialog");
  let activeCategory = "All stories";
  let query = "";

  const escapeHTML = value => String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;"
  })[char]);

  const categories = ["All stories", ...new Set(ARTICLES.map(article => article.category))];
  function renderFilters() {
    filters.innerHTML = categories.map(category => {
      const count = category === "All stories" ? ARTICLES.length : ARTICLES.filter(article => article.category === category).length;
      const active = category === activeCategory;
      return `<button class="filter-chip${active ? " active" : ""}" type="button" data-category="${escapeHTML(category)}" aria-pressed="${active}">${escapeHTML(category)}<span>${count}</span></button>`;
    }).join("");
  }

  function renderStories() {
    const normalized = query.trim().toLowerCase();
    const matches = ARTICLES.filter(article => {
      const categoryMatch = activeCategory === "All stories" || article.category === activeCategory;
      const searchMatch = !normalized || `${article.title} ${article.summary} ${article.category}`.toLowerCase().includes(normalized);
      return categoryMatch && searchMatch;
    });
    visibleCount.textContent = matches.length;
    empty.hidden = matches.length !== 0;
    grid.innerHTML = matches.map(article => `
      <article class="story-card" tabindex="0" role="button" data-id="${article.id}" aria-label="Read: ${escapeHTML(article.title)}">
        <div class="card-image"><img src="${escapeHTML(article.image)}" alt="${escapeHTML(article.alt)}" loading="lazy"><span class="card-number">${String(article.id).padStart(2, "0")}</span></div>
        <div class="card-copy"><span class="card-category">${escapeHTML(article.category)}</span><h3>${escapeHTML(article.title)}</h3><p>${escapeHTML(article.summary)}</p><span class="read-link">Read story <span>↗</span></span></div>
      </article>`).join("");
  }

  function openStory(id) {
    const article = ARTICLES.find(item => item.id === Number(id));
    if (!article) return;
    document.querySelector("#dialog-image").src = article.image;
    document.querySelector("#dialog-image").alt = article.alt;
    document.querySelector("#dialog-category").textContent = `${article.category} · STORY ${String(article.id).padStart(2, "0")}`;
    document.querySelector("#dialog-title").textContent = article.title;
    document.querySelector("#dialog-summary").textContent = article.summary;
    document.querySelector("#dialog-body").innerHTML = article.body.map(paragraph => `<p>${escapeHTML(paragraph)}</p>`).join("");
    document.querySelector("#dialog-sources").innerHTML = article.sources.length
      ? `<p class="source-label">Sources</p>${article.sources.map(source => `<a class="source-link" href="${escapeHTML(source.url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(source.label)} ↗</a>`).join("")}`
      : "";
    dialog.showModal();
  }

  filters.addEventListener("click", event => {
    const button = event.target.closest("button[data-category]");
    if (!button) return;
    activeCategory = button.dataset.category;
    renderFilters();
    renderStories();
  });
  search.addEventListener("input", () => { query = search.value; renderStories(); });
  grid.addEventListener("click", event => {
    const card = event.target.closest(".story-card");
    if (card) openStory(card.dataset.id);
  });
  grid.addEventListener("keydown", event => {
    const card = event.target.closest(".story-card");
    if (card && (event.key === "Enter" || event.key === " ")) { event.preventDefault(); openStory(card.dataset.id); }
  });
  document.querySelector("#dialog-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });

  const socialLinks = document.querySelector("#social-links");
  socialLinks.innerHTML = Object.entries(SITE.socials).map(([name, url]) => `<a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(name)} ↗</a>`).join("");
  const phoneLink = document.querySelector("#phone-link");
  phoneLink.href = `tel:${SITE.phone}`;
  document.querySelector("#year").textContent = new Date().getFullYear();
  renderFilters();
  renderStories();
})();
