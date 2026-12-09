// Menu burger mobile
document.addEventListener("DOMContentLoaded", () => {
  const btn = document.querySelector("[data-menu-button]");
  const menu = document.querySelector("[data-menu]");
  if (!btn || !menu) return;

  const setOpen = (open) => {
    menu.classList.toggle("hidden", !open);
    btn.setAttribute("aria-expanded", String(open));
  };

  btn.addEventListener("click", () => setOpen(menu.classList.contains("hidden")));
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
});
