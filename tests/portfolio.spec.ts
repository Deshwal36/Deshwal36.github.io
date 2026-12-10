import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import {
  caseStudies,
  caseStudyPath,
  caseStudySections,
} from "../data/case-studies";
import { profile } from "../data/content";
import { siteUrl } from "../lib/site-url";

test("local links, anchors and exported metadata resolve", async ({
  page,
  request,
}) => {
  await page.goto("/");
  const paths = await page
    .locator("a[href]")
    .evaluateAll((links) =>
      [...new Set(links.map((link) => link.getAttribute("href")))].filter(
        (href): href is string =>
          href !== null && (href.startsWith("/") || href.startsWith("#")),
      ),
    );

  for (const path of paths) {
    const [target, fragment] = path.split("#");
    if (fragment && (!target || target === "/"))
      await expect(page.locator(`[id="${fragment}"]`)).toHaveCount(1);
    if (target) {
      const response = await request.get(target);
      expect(response.ok(), path).toBeTruthy();
      if (fragment && target !== "/")
        expect(await response.text(), path).toContain(`id="${fragment}"`);
    }
  }

  const sitemap = await request.get("/sitemap.xml");
  expect(sitemap.ok()).toBeTruthy();
  const sitemapText = await sitemap.text();
  for (const study of caseStudies) {
    expect(sitemapText).toContain(`${siteUrl}${caseStudyPath(study.slug)}`);
  }
  expect(await (await request.get("/robots.txt")).text()).toContain(
    `${siteUrl}/sitemap.xml`,
  );

  const pdf = await request.get(profile.resume);
  expect(pdf.headers()["content-type"]).toBe("application/pdf");
  expect((await pdf.body()).subarray(0, 5).toString()).toBe("%PDF-");
  expect((await request.get("/social-preview.png")).ok()).toBeTruthy();
  expect((await request.get("/work/missing/")).status()).toBe(404);
});

test("each case study opens directly with its full article and canonical URL", async ({
  page,
}) => {
  for (const study of caseStudies) {
    const path = caseStudyPath(study.slug);
    await page.goto(path);
    await expect(
      page.getByRole("heading", { level: 1, name: study.title }),
    ).toBeVisible();
    await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
      "href",
      `${siteUrl}${path}`,
    );
    for (const [, title] of caseStudySections) {
      await expect(
        page.getByRole("heading", { level: 2, name: title }),
      ).toBeVisible();
    }
  }
});

test("keyboard access, theme persistence and accessibility", async ({
  page,
}, testInfo) => {
  await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
  await page.goto("/");
  await page.keyboard.press("Tab");
  await expect(
    page.getByRole("link", { name: "Skip to content" }),
  ).toBeFocused();
  await page.keyboard.press("Enter");
  await expect(page.locator("main")).toBeFocused();

  const theme = page.getByRole("combobox", { name: "Color theme" });
  await expect(theme).toHaveValue("dark");
  expect(
    await page
      .locator("body")
      .evaluate((body) => getComputedStyle(body).backgroundColor),
  ).toBe("rgb(10, 13, 19)");

  if (testInfo.project.name === "mobile") {
    const menu = page.getByRole("button", { name: "Menu", exact: true });
    await menu.focus();
    await page.keyboard.press("Tab");
    await expect(theme).toBeFocused();
    await menu.focus();
    await page.keyboard.press("Enter");
    await expect(page.getByRole("dialog", { name: "Site menu" })).toBeVisible();
    await expect(
      page.getByRole("button", { name: "Close menu" }),
    ).toBeFocused();
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
    await page.keyboard.press("Escape");
    await expect(menu).toBeFocused();
    await expect(
      page.getByRole("navigation", { name: "Primary mobile" }),
    ).toBeHidden();
    await page.keyboard.press("Enter");
    await page.getByRole("link", { name: "About", exact: true }).click();
    await expect(page.locator("#about")).toBeFocused();
    await expect(
      page.getByRole("navigation", { name: "Primary mobile" }),
    ).toBeHidden();
  }

  await theme.selectOption("light");
  await page.reload();
  await expect(theme).toHaveValue("light");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);

  await theme.selectOption("dark");
  await page.goto(caseStudyPath(caseStudies[0].slug));
  await expect(theme).toHaveValue("dark");
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});

test("core content and navigation are available without JavaScript", async ({
  browser,
}, testInfo) => {
  const context = await browser.newContext({
    baseURL: test.info().project.use.baseURL,
    javaScriptEnabled: false,
    viewport: {
      width: testInfo.project.name === "mobile" ? 320 : 1440,
      height: 850,
    },
  });
  try {
    const page = await context.newPage();
    await page.goto("/");
    await expect(
      page.getByRole("heading", { name: "Engineering case studies" }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", {
        name: "Let’s talk about backend engineering.",
      }),
    ).toBeVisible();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(page.viewportSize()?.width);
    if (testInfo.project.name === "mobile") {
      await page.locator("[data-mobile-fallback] summary").click();
      await expect(
        page.getByRole("navigation", { name: "Primary mobile" }),
      ).toBeVisible();
    }
    await page.getByRole("link", { name: caseStudies[0].title }).click();
    await expect(
      page.getByRole("heading", { name: caseStudies[0].title }),
    ).toBeVisible();
  } finally {
    await context.close();
  }
});

test("fixed navigation changes at 1100 and aligns anchors below the header", async ({
  page,
}) => {
  await page.setViewportSize({ width: 1101, height: 900 });
  await page.goto("/");
  await expect(
    page.getByRole("navigation", { name: "Primary", exact: true }),
  ).toBeVisible();
  await page.setViewportSize({ width: 1100, height: 900 });
  const trigger = page.getByRole("button", { name: "Menu", exact: true });
  await trigger.click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.setViewportSize({ width: 1101, height: 900 });
  await expect(page.getByRole("dialog")).toBeHidden();
  await page
    .getByRole("navigation", { name: "Primary", exact: true })
    .getByRole("link", { name: "About" })
    .click();
  await expect(page).toHaveURL(/#about$/);
  const header = page.locator("[data-site-header]");
  await expect(header).toHaveAttribute("data-scrolled", "");
  await expect(page.locator("[data-scroll-progress]")).not.toHaveCSS(
    "transform",
    "matrix(0, 0, 0, 1, 0, 0)",
  );
  const headerBottom = await header.evaluate(
    (node) => node.getBoundingClientRect().bottom,
  );
  const sectionTop = await page
    .locator("#about")
    .evaluate((node) => node.getBoundingClientRect().top);
  expect(sectionTop).toBeGreaterThanOrEqual(headerBottom - 1);
});

test("the introductory mark yields to reduced motion", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "reduce", colorScheme: "light" });
  await page.goto("/");
  await expect(page.locator(".hero-intro-mark")).toBeHidden();
  await expect(
    page.locator(".hero").getByText("Open to global opportunities"),
  ).toBeVisible();
  const picker = page.getByRole("combobox", { name: "Color theme" });
  await picker.selectOption("system");
  await page.reload();
  await expect(picker).toHaveValue("system");
  await expect(page.locator("body")).toHaveCSS(
    "background-color",
    "rgb(241, 243, 247)",
  );
});

test("theme and navigation initialize after a cached script loads on a second route", async ({
  page,
}) => {
  await page.goto("/");
  const theme = page.getByRole("combobox", { name: "Color theme" });
  await expect(theme).toBeVisible();
  await page.goto("/architecture/");
  await expect(page.locator('script[src="/portfolio.js"]')).toHaveJSProperty(
    "defer",
    true,
  );
  await expect(page.locator("html")).toHaveAttribute("data-enhanced-nav", "");
  await theme.selectOption("light");
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
});
