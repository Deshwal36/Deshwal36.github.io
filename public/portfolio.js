const themePicker = document.querySelector("[data-theme-picker]");
if (themePicker instanceof HTMLSelectElement) {
  themePicker.value = document.documentElement.dataset.theme || "dark";
  themePicker.addEventListener("change", () => {
    const theme = themePicker.value;
    document.documentElement.dataset.theme = theme;
    try {
      localStorage.setItem("portfolio-color-theme", theme);
    } catch {
      // The active theme still works when storage is unavailable.
    }
  });
  themePicker.closest("label").hidden = false;
}

const root = document.documentElement;
const header = document.querySelector("[data-site-header]");
const progress = document.querySelector("[data-scroll-progress]");
let trackingScroll = false;

function updateHeader() {
  trackingScroll = false;
  const scrolled = window.scrollY;
  const travel = root.scrollHeight - innerHeight;
  header?.toggleAttribute("data-scrolled", scrolled > 32);
  if (progress)
    progress.style.transform = `scaleX(${travel > 0 ? Math.min(1, Math.max(0, scrolled / travel)) : 0})`;
}
function scheduleHeader() {
  if (trackingScroll) return;
  trackingScroll = true;
  requestAnimationFrame(updateHeader);
}
if (header) {
  updateHeader();
  window.addEventListener("scroll", scheduleHeader, { passive: true });
  window.addEventListener("resize", scheduleHeader);
  window.addEventListener("load", scheduleHeader, { once: true });
}

const menu = document.querySelector("[data-mobile-menu]");
const menuTrigger = document.querySelector("[data-menu-trigger]");
if (
  menu instanceof HTMLDialogElement &&
  menuTrigger instanceof HTMLButtonElement &&
  typeof menu.showModal === "function"
) {
  let selectedTarget;
  root.dataset.enhancedNav = "";
  menuTrigger.addEventListener("click", () => {
    selectedTarget = undefined;
    menu.showModal();
    menuTrigger.setAttribute("aria-expanded", "true");
  });
  menu.addEventListener("close", () => {
    menuTrigger.setAttribute("aria-expanded", "false");
    if (selectedTarget) {
      const target = selectedTarget;
      selectedTarget = undefined;
      target.tabIndex = -1;
      requestAnimationFrame(() => target.focus({ preventScroll: true }));
    } else if (menuTrigger.offsetParent) {
      menuTrigger.focus({ preventScroll: true });
    }
  });
  menu.addEventListener("click", (event) => {
    const link = event.target instanceof Element && event.target.closest("a");
    if (
      !link ||
      event.metaKey ||
      event.ctrlKey ||
      event.shiftKey ||
      event.altKey
    )
      return;
    if (link.pathname === location.pathname && link.hash) {
      selectedTarget = document.getElementById(link.hash.slice(1));
    }
    menu.close();
  });
  matchMedia("(min-width: 1101px)").addEventListener("change", (event) => {
    if (event.matches && menu.open) menu.close();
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

const chapterSection = document.querySelector("[data-chapter-scroll]");
if (chapterSection) {
  const chapterViewport = chapterSection.querySelector(
    "[data-chapter-viewport]",
  );
  const chapterTrack = chapterSection.querySelector("[data-chapter-track]");
  const horizontalLayout = matchMedia(
    "(min-width: 1150px) and (min-height: 700px) and (prefers-reduced-motion: no-preference)",
  );
  const scrollPerPixel = 0.87;
  let travel = 0;
  let start = 0;
  let chapterFrame;

  function renderChapters() {
    chapterFrame = undefined;
    const offset = Math.min(
      travel,
      Math.max(0, (scrollY - start) / scrollPerPixel),
    );
    chapterTrack.style.setProperty("--chapter-offset", `${-offset}px`);
  }

  function measureChapters() {
    if (horizontalLayout.matches) {
      chapterSection.dataset.chapterMode = "horizontal";
      const headerHeight = parseFloat(getComputedStyle(chapterViewport).top);
      if (
        chapterViewport.offsetHeight <= innerHeight - headerHeight &&
        chapterTrack.offsetWidth > chapterViewport.clientWidth
      ) {
        travel = chapterTrack.offsetWidth - chapterViewport.clientWidth;
        chapterSection.style.height = `${chapterViewport.offsetHeight + Math.ceil(travel * scrollPerPixel)}px`;
        start =
          chapterSection.getBoundingClientRect().top + scrollY - headerHeight;
        renderChapters();
        return;
      }
    }

    travel = 0;
    chapterSection.removeAttribute("data-chapter-mode");
    chapterSection.style.removeProperty("height");
    chapterTrack.style.removeProperty("--chapter-offset");
  }

  window.addEventListener(
    "scroll",
    () => {
      if (travel && chapterFrame === undefined)
        chapterFrame = requestAnimationFrame(renderChapters);
    },
    { passive: true },
  );

  chapterTrack.addEventListener("focusin", (event) => {
    if (!travel || !(event.target instanceof HTMLElement)) return;
    const link = event.target;
    const rect = link.getBoundingClientRect();
    const viewportRect = chapterViewport.getBoundingClientRect();
    const viewportGutter = 20;
    if (
      rect.left < viewportRect.left + viewportGutter ||
      rect.right > viewportRect.right - viewportGutter
    ) {
      const chapter = link.closest("[data-chapter]");
      const offset = chapter.offsetLeft - viewportGutter;
      window.scrollTo({
        top: start + Math.min(travel, offset) * scrollPerPixel,
        behavior: "instant",
      });
      renderChapters();
    }
  });

  const chapterResize = new ResizeObserver(measureChapters);
  chapterResize.observe(chapterTrack);
  horizontalLayout.addEventListener("change", measureChapters);
  window.addEventListener("resize", measureChapters);
  document.fonts.ready.then(measureChapters);
  measureChapters();
}

if ("IntersectionObserver" in window) {
  const entries = document.querySelectorAll("[data-reveal]");
  if (entries.length) {
    const reveal = new IntersectionObserver(
      (observations) => {
        for (const observation of observations) {
          if (!observation.isIntersecting) continue;
          observation.target.dataset.revealed = "";
          reveal.unobserve(observation.target);
        }
      },
      { threshold: 0.12 },
    );
    root.dataset.revealReady = "";
    entries.forEach((entry) => reveal.observe(entry));
  }
}
