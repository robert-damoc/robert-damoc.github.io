// Light/dark button. Without a choice, the page follows the device setting.
(() => {
  const root = document.documentElement;
  const device = matchMedia("(prefers-color-scheme: dark)");
  const deviceTheme = () => (device.matches ? "dark" : "light");

  try {
    const saved = localStorage.getItem("theme");
    if (saved === "light" || saved === "dark") root.dataset.theme = saved;
  } catch {}

  document.addEventListener("DOMContentLoaded", () => {
    const button = document.querySelector(".theme");
    const current = () => root.dataset.theme || deviceTheme();
    const label = () => button.setAttribute("aria-label", `Switch to ${current() === "dark" ? "light" : "dark"} theme`);

    button.addEventListener("click", () => {
      const next = current() === "dark" ? "light" : "dark";
      // Picking the device's own theme goes back to following the device
      const follow = next === deviceTheme();
      if (follow) delete root.dataset.theme;
      else root.dataset.theme = next;
      try {
        if (follow) localStorage.removeItem("theme");
        else localStorage.setItem("theme", next);
      } catch {}
      label();
    });

    device.addEventListener("change", label);
    label();
    button.hidden = false;
  });
})();
