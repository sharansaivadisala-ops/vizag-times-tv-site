// Replace all contents of app.js with this:
const CATEGORIES = ["All Articles"];
const grid = document.querySelector("#story-grid");
const filters = document.querySelector("#filters");
const empty = document.querySelector("#empty-state");
let activeCategory = "All Articles";

function escapeHTML(value = "") {
  return String(value).replace(/[&<>"']/g, char => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
  })[char]);
}

function renderFilters() {
  filters.innerHTML = CATEGORIES.map(category => {
    const count = category === "All Articles"
  ? PHOTOS.length
  : PHOTOS.filter(photo => photo.category === category).length;

    return `<button class="filter-chip ${category === activeCategory ? "active" : ""}"
      data-category="${category}" aria-pressed="${category === activeCategory}">
      ${category}<span>${count}</span>
    </button>`;
  }).join("");

  filters.querySelectorAll("button").forEach(button => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      renderFilters();
      renderPhotos();
    });
  });
}

function showPhoto(photo) {
  const dialog = document.querySelector("#story-dialog");
  const imagePath = `images/work/${photo.file}`;

  document.querySelector("#dialog-content").innerHTML =
    `<div class="dialog-image"><img src="${escapeHTML(imagePath)}" alt="${escapeHTML(photo.file)}"></div>`;

  dialog.showModal();
}

function renderPhotos() {
  const photos = PHOTOS.filter(photo =>
    activeCategory === "All photos" || photo.category === activeCategory
  );

  empty.hidden = photos.length > 0;
  grid.innerHTML = photos.map((photo, index) => `
    <article class="story-card" data-index="${index}" tabindex="0" role="button"
      aria-label="Open photo ${escapeHTML(photo.file)}">
      <div class="story-image">
        <img src="${escapeHTML(`images/work/${photo.file}`)}"
          alt="${escapeHTML(photo.file)}" loading="lazy">
        <span class="card-category">${escapeHTML(photo.category)}</span>
      </div>
    </article>
  `).join("");

  grid.querySelectorAll(".story-card").forEach((card, index) => {
    card.addEventListener("click", () => showPhoto(photos[index]));
    card.addEventListener("keydown", event => {
      if (event.key === "Enter" || event.key === " ") {
        event.preventDefault();
        showPhoto(photos[index]);
      }
    });
  });

  document.querySelector("#story-count").textContent =
    `${photos.length} ${photos.length === 1 ? "PHOTO" : "PHOTOS"}`;
}

document.querySelector(".dialog-close").addEventListener("click", () => {
  document.querySelector("#story-dialog").close();
});

document.querySelector("#story-dialog").addEventListener("click", event => {
  if (event.target === event.currentTarget) event.currentTarget.close();
});

const phone = SITE.phone || "";
document.querySelector("#phone-link").href = phone ? `tel:${phone}` : "#contact";
document.querySelector("#social-links").innerHTML =
  Object.entries(SITE.socials || {}).map(([name, url]) =>
    `<a href="${escapeHTML(url)}" target="_blank" rel="noopener noreferrer">${escapeHTML(name)} <span>↗</span></a>`
  ).join("");

document.querySelector("#year").textContent = new Date().getFullYear();

renderFilters();
renderPhotos();