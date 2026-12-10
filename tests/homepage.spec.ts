import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { profile } from "../data/content";

test("chapters follow native scroll, reveal focused links and release the page", async ({
  page,
}, testInfo) => {
  await page.setViewportSize({
    width: testInfo.project.name === "mobile" ? 390 : 1440,
    height: 900,
  });
  await page.goto("/");
  const work = page.locator("[data-chapter-scroll]");
  const chapters = work.locator("[data-chapter]");
  await expect(chapters).toHaveCount(4);
  if (testInfo.project.name === "mobile") {
    await expect(work).not.toHaveAttribute("data-chapter-mode", "horizontal");
    const first = await chapters.first().boundingBox();
    const last = await chapters.last().boundingBox();
    expect(last!.y).toBeGreaterThan(first!.y + first!.height);
    return;
  }

  await expect(work).toHaveAttribute("data-chapter-mode", "horizontal");
  const firstLink = chapters.first().getByRole("link");
  await firstLink.focus();
  await page.keyboard.press("Tab");
  const nextLink = chapters.nth(1).getByRole("link").first();
  await expect(nextLink).toBeFocused();
  await expect(nextLink).toBeInViewport();
  const track = work.locator("[data-chapter-track]");
  await expect
    .poll(() =>
      track.evaluate((el) => new DOMMatrix(getComputedStyle(el).transform).m41),
    )
    .toBeLessThan(-100);
  await page.locator("#projects").scrollIntoViewIfNeeded();
  await expect(page.locator("#projects h2")).toBeInViewport();
});

test("capabilities and FAQ open by keyboard with reduced motion", async ({
  page,
}) => {
  await page.emulateMedia({ reducedMotion: "reduce" });
  await page.goto("/");
  await expect(page.locator("[data-chapter-scroll]")).not.toHaveAttribute(
    "data-chapter-mode",
    "horizontal",
  );
  await expect(page.getByLabel("Pause technology motion")).toBeHidden();
  const capability = page
    .locator("#skills summary")
    .filter({ hasText: "Event-driven architecture" });
  await capability.focus();
  await page.keyboard.press("Enter");
  await expect(capability.locator("..")).toHaveAttribute("open", "");
  await expect(page.locator("#skills details[open]")).toHaveCount(1);
  const faq = page
    .locator("#faq summary")
    .filter({ hasText: "Where can I review" });
  await faq.focus();
  await page.keyboard.press("Space");
  const resume = faq
    .locator("..")
    .getByRole("link", { name: "download my résumé" });
  await expect(resume).toHaveAttribute("href", profile.resume);
  const download = page.waitForEvent("download");
  await resume.click();
  expect((await download).suggestedFilename()).toBe(
    "Shivam_Deshwal_Resume.pdf",
  );
});

test("homepage fits compact and wide screens and passes Axe in both themes", async ({
  page,
}, testInfo) => {
  const sizes =
    testInfo.project.name === "mobile" ? [320, 390, 768] : [1280, 1440];
  for (const width of sizes) {
    await page.setViewportSize({ width, height: 900 });
    await page.goto("/");
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(width);
  }
  const portrait = page.getByRole("img", {
    name: "Portrait of Shivam Deshwal",
  });
  await expect
    .poll(() =>
      portrait.evaluate((image: HTMLImageElement) => image.naturalWidth),
    )
    .toBeGreaterThan(0);
  const portraitUrl = await portrait.evaluate(
    (image: HTMLImageElement) => image.currentSrc,
  );
  expect((await page.request.get(portraitUrl)).headers()["content-type"]).toBe(
    "image/webp",
  );
  for (const download of await page.locator("a[download]").all()) {
    await expect(download).toHaveAttribute("href", profile.resume);
  }
  const pause = page.getByLabel("Pause technology motion");
  await pause.check();
  await expect(page.locator(".marquee-track").first()).toHaveCSS(
    "animation-play-state",
    "paused",
  );
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  await page
    .getByRole("combobox", { name: "Color theme" })
    .selectOption("light");
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
});
