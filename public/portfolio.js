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

for (const example of document.querySelectorAll("[data-code-example]")) {
  const code = example.querySelector("pre > code");
  const toolbar = example.querySelector(".code-toolbar");
  if (!code || !toolbar || !navigator.clipboard?.writeText) continue;

  const button = document.createElement("button");
  button.type = "button";
  button.textContent = "Copy code";
  const status = document.createElement("span");
  status.className = "code-copy-status";
  status.setAttribute("role", "status");
  button.addEventListener("click", async () => {
    status.textContent = "";
    try {
      // The Markdown renderer adds a final newline when the fence omits one.
      await navigator.clipboard.writeText(code.textContent);
      status.textContent = "Copied";
    } catch {
      status.textContent = "Copy failed. Select the code to copy it.";
    }
  });
  toolbar.append(status, button);
}

const archive = document.querySelector("[data-blog-archive]");
const categoryFilter = archive?.querySelector("[data-blog-filter]");
const categoryPicker = categoryFilter?.querySelector("select");
const categoryStatus = archive?.querySelector("[data-blog-filter-status]");
if (categoryPicker && categoryStatus) {
  categoryFilter.hidden = false;
  const entries = archive.querySelectorAll("[data-article-category]");
  categoryPicker.addEventListener("change", () => {
    let count = 0;
    for (const entry of entries) {
      entry.hidden =
        !!categoryPicker.value &&
        entry.dataset.articleCategory !== categoryPicker.value;
      if (!entry.hidden) count++;
    }
    categoryStatus.textContent = `${count} matching ${count === 1 ? "article" : "articles"}`;
  });
}
