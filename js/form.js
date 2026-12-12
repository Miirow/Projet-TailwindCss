// Validation du formulaire d'inscription (sans librairie)
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("tournoi-form");
  const success = document.getElementById("form-success");
  const power = document.getElementById("power");
  const powerOut = document.getElementById("power-output");
  const message = document.getElementById("message");
  const messageCount = document.getElementById("message-count");
  const submitBtn = form?.querySelector('button[type="submit"]');
  if (!form) return;

  // La date minimale = aujourd'hui
  form.elements.date.min = new Date().toISOString().split("T")[0];
  power.addEventListener("input", () => (powerOut.textContent = power.value));

  // Compteur de caractères : data-limit="true" à partir de 180 -> la variante data-[limit=true]: colore le texte
  const updateCount = () => {
    const n = message.value.length;
    messageCount.textContent = `${n}/${message.maxLength} caractères`;
    messageCount.dataset.limit = String(n >= message.maxLength - 20);
  };
  message.addEventListener("input", updateCount);

  // Une règle par champ : retourne un message d'erreur ou "" si OK
  const rules = {
    name: (f) => (f.name.value.trim().length < 2 ? "Entre au moins 2 caractères." : ""),
    email: (f) =>
      /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.value.trim()) ? "" : "Entre un email valide (ex : toi@exemple.fr).",
    race: (f) => (f.race.value ? "" : "Choisis ta race."),
    date: (f) => {
      if (!f.date.value) return "Choisis une date.";
      return f.date.value < f.date.min ? "La date doit être aujourd'hui ou plus tard." : "";
    },
    style: (f) => (f.querySelector('input[name="style"]:checked') ? "" : "Sélectionne un style de combat."),
    techniques: (f) => (f.querySelector('input[name="techniques"]:checked') ? "" : "Coche au moins une technique."),
    terms: (f) => (f.terms.checked ? "" : "Tu dois accepter le règlement."),
  };

  const controlsOf = (name) => form.querySelectorAll(`[name="${name}"]`);

  function showError(name, message) {
    const box = form.querySelector(`[data-error-for="${name}"]`);
    box.textContent = message;
    box.classList.toggle("hidden", !message);
    controlsOf(name).forEach((c) => {
      if (message) c.setAttribute("aria-invalid", "true");
      else c.removeAttribute("aria-invalid");
    });
  }

  function validateField(name) {
    const message = rules[name](form);
    showError(name, message);
    return !message;
  }

  // Validation en direct : à la sortie du champ, puis à chaque modification
  Object.keys(rules).forEach((name) => {
    controlsOf(name).forEach((c) => {
      c.addEventListener("blur", () => validateField(name));
      c.addEventListener("change", () => validateField(name));
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    success.classList.add("hidden");
    const invalid = Object.keys(rules).filter((n) => !validateField(n));

    if (invalid.length) {
      controlsOf(invalid[0])[0].focus(); // focus sur la première erreur
      return;
    }
    const data = new FormData(form);

    // Simulation d'un envoi au serveur : le bouton passe en disabled
    // -> le CSS (disabled: et group-disabled:) affiche le spinner et "Envoi en cours…"
    submitBtn.disabled = true;
    setTimeout(() => {
      submitBtn.disabled = false;
      success.querySelector("[data-success-text]").textContent =
        `Bienvenue ${data.get("name")} ! Ton combat (${data.get("style")}) est prévu le ${data.get("date")}.`;
      success.classList.remove("hidden");
      success.focus();
      form.reset();
    }, 1000);
  });

  form.addEventListener("reset", () => {
    Object.keys(rules).forEach((n) => showError(n, ""));
    // setTimeout : on attend que le navigateur ait remis les valeurs par défaut
    setTimeout(() => {
      powerOut.textContent = power.value;
      updateCount();
    });
  });
});
