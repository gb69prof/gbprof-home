(() => {
  const button = document.querySelector(".lim");
  if (!button) return;
  const root = document.documentElement;
  const key = "gbprof.sociologia.lim";

  function applyMode(active) {
    root.classList.toggle("lim-mode", active);
    button.setAttribute("aria-pressed", String(active));
  }

  let active = false;
  try {
    active = sessionStorage.getItem(key) === "on";
  } catch {
    // Il comando funziona anche quando il browser blocca la memoria di sessione.
  }
  applyMode(active);
  button.hidden = false;
  button.addEventListener("click", () => {
    const next = !root.classList.contains("lim-mode");
    applyMode(next);
    try {
      sessionStorage.setItem(key, next ? "on" : "off");
    } catch {
      // La preferenza rimane attiva nella pagina corrente.
    }
  });
})();
