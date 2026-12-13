// Filtre des cartes personnages par catégorie (race)
document.addEventListener("DOMContentLoaded", () => {
  const group = document.querySelector("[data-filter-group]");
  const items = document.querySelectorAll("[data-filter-list] > li");
  const count = document.querySelector("[data-filter-count]");
  if (!group) return;

  const apply = (filter) => {
    let n = 0;
    items.forEach((li) => {
      const show = filter === "tous" || li.dataset.category === filter;
      li.classList.toggle("hidden", !show);
      if (show) n++;
    });
    group.querySelectorAll("[data-filter]").forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.filter === filter))
    );
    count.textContent = `${n} personnage${n > 1 ? "s" : ""} affiché${n > 1 ? "s" : ""}`;
  };

  group.addEventListener("click", (e) => {
    const btn = e.target.closest("[data-filter]");
    if (btn) apply(btn.dataset.filter);
  });
  apply("tous");
});
