import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";

test("archival explorer changes paths and explanations with keyboard controls", async ({
  page,
}, testInfo) => {
  await page.goto(testInfo.project.name === "desktop" ? "/" : "/architecture/");
  const explorer = page.locator("[data-architecture-explorer]");
  const transaction = explorer.getByRole("radio", { name: "Transaction flow" });
  await expect(transaction).toBeChecked();
  const path = explorer
    .locator("path[data-explorer-views='transaction']")
    .first();
  const focusedStroke = await path.evaluate(
    (node) => getComputedStyle(node).stroke,
  );
  await transaction.focus();
  await page.keyboard.press("ArrowRight");
  await expect(
    explorer.getByRole("radio", { name: "Asynchronous archival" }),
  ).toBeChecked();
  await expect(
    explorer.getByRole("heading", { name: "Asynchronous archival" }),
  ).toBeVisible();
  await expect(path).not.toHaveCSS("stroke", focusedStroke);
  await page.keyboard.press("ArrowRight");
  await expect(
    explorer.getByRole("radio", { name: "Failure and recovery" }),
  ).toBeChecked();
  await expect(
    explorer.getByText("Keep the source record", { exact: false }),
  ).toBeVisible();
  await expect(
    explorer.getByRole("heading", { name: "Transaction flow" }),
  ).toBeHidden();
  await page
    .getByRole("combobox", { name: "Color theme" })
    .selectOption("light");
  expect(
    (
      await new AxeBuilder({ page })
        .include("[data-architecture-explorer]")
        .analyze()
    ).violations,
  ).toEqual([]);
});

test("archival explorer works at 320 px with JavaScript disabled and reduced motion", async ({
  browser,
}, testInfo) => {
  const context = await browser.newContext({
    baseURL: testInfo.project.use.baseURL,
    viewport: { width: 320, height: 650 },
    javaScriptEnabled: false,
    reducedMotion: "reduce",
  });
  try {
    const page = await context.newPage();
    await page.goto("/architecture/#explorer");
    const explorer = page.locator("[data-architecture-explorer]");
    await explorer.getByRole("radio", { name: "Failure and recovery" }).check();
    await expect(
      explorer.getByRole("heading", { name: "Failure and recovery" }),
    ).toBeVisible();
    await expect(explorer.locator(".explorer-path").first()).toHaveCSS(
      "transition-duration",
      "0s",
    );
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(320);
  } finally {
    await context.close();
  }
});

test("impact links to supporting work and the separate About photo is lazy", async ({
  page,
  request,
}) => {
  await page.goto("/");
  const ledger = page.getByRole("region", { name: "Engineering impact" });
  await expect(ledger.getByRole("listitem")).toHaveCount(4);
  await expect(
    ledger.getByText("Publicis Sapient · Platform scale"),
  ).toBeVisible();
  for (const link of await ledger.getByRole("link").all()) {
    const href = await link.getAttribute("href");
    expect((await request.get(href!)).ok()).toBeTruthy();
  }
  const photo = page.locator("#about").getByRole("img");
  await expect(photo).toHaveAttribute("loading", "lazy");
  await expect(photo).toHaveAttribute("src", "/shivam-about.webp");
  await photo.scrollIntoViewIfNeeded();
  await expect
    .poll(() => photo.evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBe(820);
});
