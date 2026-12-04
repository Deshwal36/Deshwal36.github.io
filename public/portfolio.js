const themePicker = document.querySelector("[data-theme-picker]");
if (themePicker instanceof HTMLSelectElement) {
  themePicker.value = document.documentElement.dataset.theme || "system";
  themePicker.addEventListener("change", () => {
    const theme = themePicker.value;
    if (theme === "system") {
      delete document.documentElement.dataset.theme;
    } else {
      document.documentElement.dataset.theme = theme;
    }
    try {
      localStorage.setItem("portfolio-color-theme", theme);
    } catch {
      // The active theme still works when storage is unavailable.
    }
  });
  themePicker.closest("label").hidden = false;
}

const mobileNavigation = document.querySelector("[data-mobile-navigation]");
if (mobileNavigation instanceof HTMLDetailsElement) {
  const summary = mobileNavigation.querySelector("summary");
  mobileNavigation.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && mobileNavigation.open) {
      mobileNavigation.open = false;
      summary.focus();
    }
  });
  mobileNavigation.addEventListener("click", (event) => {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest("a");
    if (!link) return;
    mobileNavigation.open = false;
    if (link.pathname !== location.pathname || !link.hash) return;
    const section = document.getElementById(link.hash.slice(1));
    if (section) {
      section.tabIndex = -1;
      section.focus({ preventScroll: true });
    }
  });
}
