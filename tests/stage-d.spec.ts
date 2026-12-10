import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { caseStudies, caseStudyPath } from "../data/case-studies";
import { profile } from "../data/content";
import { siteUrl } from "../lib/site-url";

const routes = [
  "/work/",
  "/architecture/",
  "/experience/",
  "/projects/",
  "/blog/",
];

test("new static routes have canonical metadata and working navigation", async ({
  page,
  request,
}) => {
  const sitemap = await (await request.get("/sitemap.xml")).text();
  for (const route of routes) {
    expect((await page.goto(route))?.status()).toBe(200);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      "href",
      `${siteUrl}${route}`,
    );
    expect(sitemap).toContain(`<loc>${siteUrl}${route}</loc>`);
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(page.viewportSize()?.width);
  }
  await page.goto("/work/");
  for (const study of caseStudies) {
    await expect(
      page.locator(`main a[href="${caseStudyPath(study.slug)}"]`),
    ).toHaveCount(1);
  }
  await page.goto("/experience/");
  await expect(
    page.getByRole("link", { name: "Download résumé" }),
  ).toHaveAttribute("href", profile.resume);
});

test("flagship case study and architecture distinguish illustration from experience", async ({
  page,
}) => {
  for (const slug of [
    "event-driven-archival",
    "invoicing-and-credit-notes",
    "asynchronous-job-scheduling",
  ]) {
    await page.goto(caseStudyPath(slug));
    await expect(
      page.getByText("Conceptual workflow", { exact: true }),
    ).toBeVisible();
    await expect(
      page.getByRole("table", {
        name: "Design analysis using illustrative alternatives",
      }),
    ).toBeVisible();
    await expect(
      page.getByRole("heading", { name: "Illustrative failure and recovery" }),
    ).toBeVisible();
  }
  await page.goto("/architecture/");
  await page
    .getByRole("navigation", { name: "In this architecture" })
    .getByRole("link", { name: "Failure and recovery" })
    .click();
  await expect(page).toHaveURL(/#recovery$/);
  await expect(
    page.getByRole("table", { name: "Illustrative failure matrix" }),
  ).toBeVisible();
});

test("secondary-page layouts pass Axe in both themes", async ({
  page,
}, project) => {
  const destinations =
    project.project.name === "mobile"
      ? ["/architecture/", "/projects/", "/blog/"]
      : ["/work/", "/work/event-driven-archival/", "/experience/"];
  for (const route of destinations) {
    await page.goto(route);
    const theme = page.getByRole("combobox", { name: "Color theme" });
    for (const color of ["dark", "light"]) {
      await theme.selectOption(color);
      expect(
        (await new AxeBuilder({ page }).analyze()).violations,
        `${route} ${color}`,
      ).toEqual([]);
    }
  }
});

test("the last desktop chapter fits fully before the rail releases", async ({
  page,
}, project) => {
  test.skip(project.project.name !== "desktop", "Desktop sticky layout");
  await page.setViewportSize({ width: 1440, height: 900 });
  await page.goto("/");
  const rail = page.locator("[data-chapter-scroll]");
  await expect(rail).toHaveAttribute("data-chapter-mode", "horizontal");
  await rail.evaluate((el) => {
    const viewport = el.firstElementChild as HTMLElement;
    scrollTo(
      0,
      el.getBoundingClientRect().top +
        scrollY -
        82 +
        el.clientHeight -
        viewport.offsetHeight -
        1,
    );
  });
  const last = rail.locator("[data-chapter]").last();
  await expect(last).toBeInViewport({ ratio: 0.98 });
  await expect(last.getByRole("img")).toBeInViewport();
  await expect(
    last.getByRole("link", { name: "View capital markets experience" }),
  ).toBeInViewport();
  await page.locator("#projects").scrollIntoViewIfNeeded();
  await expect(page.locator("#projects h2")).toBeInViewport();
});
