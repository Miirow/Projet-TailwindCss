// Gestion du thème clair / sombre.
// Priorité : choix sauvegardé > préférence système.
const root = document.documentElement;
const STORAGE_KEY = "theme";

function applyTheme(theme) {
  root.classList.toggle("dark", theme === "dark");
  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(theme === "dark"));
  });
}

function currentTheme() {
  return root.classList.contains("dark") ? "dark" : "light";
}

document.addEventListener("DOMContentLoaded", () => {
  applyTheme(currentTheme());
  document.querySelectorAll("[data-theme-toggle]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const next = currentTheme() === "dark" ? "light" : "dark";
      try { localStorage.setItem(STORAGE_KEY, next); } catch (e) {}
      applyTheme(next);
    });
  });
});

// Si l'utilisateur n'a rien choisi, on suit le système en direct
window.matchMedia("(prefers-color-scheme: dark)").addEventListener("change", (e) => {
  if (!localStorage.getItem(STORAGE_KEY)) applyTheme(e.matches ? "dark" : "light");
});
