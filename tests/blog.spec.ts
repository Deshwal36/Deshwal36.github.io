import AxeBuilder from "@axe-core/playwright";
import { expect, test } from "@playwright/test";
import { caseStudyPath } from "../data/case-studies";
import {
  articlePath,
  blogPath,
  feedPath,
  getArticles,
  parseArticle,
  publishedArticles,
} from "../lib/blog";
import { renderArticle } from "../lib/article-markdown";
import { absoluteUrl } from "../lib/site-url";

const slug = "failure-tolerant-archival-pipeline-kafka-java";
const article = getArticles().find((entry) => entry.slug === slug);
const path = articlePath(slug);

test("blog is linked both ways and exported with article metadata", async ({
  page,
  request,
}) => {
  await page.goto("/");
  const nav = page.getByRole("navigation", { name: "Primary", exact: true });
  if (await nav.isVisible()) {
    await nav.getByRole("link", { name: "Writing" }).click();
  } else {
    await page.getByRole("button", { name: "Menu", exact: true }).click();
    await page
      .getByRole("navigation", { name: "Primary mobile" })
      .getByRole("link", { name: "Writing" })
      .click();
  }
  await expect(page).toHaveURL(blogPath);
  await expect(
    page.getByRole("heading", { name: "Published articles" }),
  ).toBeVisible();
  if (!article) {
    await expect(
      page.getByRole("region", { name: "Private review" }),
    ).toHaveCount(0);
    expect((await request.get(path)).status()).toBe(404);
    return;
  }
  const listing = page.getByRole("region", {
    name: article.status === "draft" ? "Private review" : "Featured article",
  });
  await expect(listing.getByText(/min read/)).toBeVisible();
  await listing.getByRole("link", { name: article.title }).click();
  await expect(page).toHaveURL(path);
  await expect(
    page.getByRole("heading", { level: 1, name: article.title }),
  ).toBeVisible();
  await expect(page.locator("link[rel=canonical]")).toHaveAttribute(
    "href",
    absoluteUrl(path),
  );
  await expect(page.locator('meta[property="og:url"]')).toHaveAttribute(
    "content",
    absoluteUrl(path),
  );
  await expect(page.locator('meta[property="og:type"]')).toHaveAttribute(
    "content",
    "article",
  );
  await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
    "content",
    absoluteUrl(article.cover?.src ?? "/social-preview.png"),
  );
  await expect(
    page.locator('link[type="application/rss+xml"]'),
  ).toHaveAttribute("href", absoluteUrl(feedPath));
  if (article.status === "published") {
    await expect(
      page.locator('meta[property="article:published_time"]'),
    ).toHaveAttribute("content", article.publishedAt);
  } else {
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute(
      "content",
      /noindex/,
    );
  }

  for (const slug of article.caseStudies) {
    const study = caseStudyPath(slug);
    await page.locator(`a[href="${study}"]`).click();
    await expect(page).toHaveURL(study);
    await page.getByRole("link", { name: article.title }).click();
    await expect(page).toHaveURL(path);
  }
  expect((await request.get("/blog/unknown-article/")).status()).toBe(404);
});

test("RSS and sitemap contain published articles and exclude drafts", async ({
  request,
}) => {
  const feed = await request.get(feedPath);
  expect(feed.ok()).toBeTruthy();
  expect(feed.headers()["content-type"]).toContain("application/rss+xml");
  const xml = await feed.text();
  expect(xml).toContain('<rss version="2.0"');
  expect(xml).toContain(`<link>${absoluteUrl(blogPath)}</link>`);
  const sitemap = await (await request.get("/sitemap.xml")).text();
  expect(sitemap).toContain(`<loc>${absoluteUrl(blogPath)}</loc>`);
  for (const entry of getArticles()) {
    const url = absoluteUrl(articlePath(entry.slug));
    if (entry.status === "published") {
      expect(xml).toContain(`<guid isPermaLink="true">${url}</guid>`);
      expect(sitemap).toContain(`<loc>${url}</loc>`);
    } else {
      expect(xml).not.toContain(url);
      expect(sitemap).not.toContain(url);
    }
  }
});

test("article keyboard navigation, highlighting, copy and both themes", async ({
  page,
  context,
}) => {
  if (!article)
    return test.skip(
      true,
      "Only the publication index is available in this export.",
    );
  const { baseURL } = test.info().project.use;
  await context.grantPermissions(["clipboard-read", "clipboard-write"], {
    origin: baseURL,
  });
  await page.goto(path);
  const toc = page.getByRole("navigation", { name: "In this article" });
  for (const link of await toc.getByRole("link").all()) {
    const fragment = await link.getAttribute("href");
    await expect(page.locator(`[id="${fragment?.slice(1)}"]`)).toHaveCount(1);
  }
  const section = toc.getByRole("link", {
    name: "Work through the crash windows",
  });
  await section.focus();
  await page.keyboard.press("Enter");
  await expect(page).toHaveURL(/#article-work-through-the-crash-windows$/);
  await expect(page.getByRole("figure")).toHaveCount(2);
  await expect(page.locator(".blog-sequence li")).toHaveCount(7);
  await expect(page.locator(".technical-callout")).toContainText(
    "An offset measures read progress",
  );
  await expect(page.getByRole("table")).toHaveCount(2);
  const code = page.locator("pre code.language-java");
  await expect(code.locator(".hljs-keyword").first()).toBeVisible();
  const copy = page.getByRole("button", { name: "Copy code" });
  await copy.focus();
  await page.keyboard.press("Enter");
  await expect(page.getByRole("status")).toHaveText("Copied");
  const clipboard = await page.evaluate(() => navigator.clipboard.readText());
  expect(clipboard).toBe(await code.textContent());

  for (const theme of ["light", "dark"]) {
    await page
      .getByRole("combobox", { name: "Color theme" })
      .selectOption(theme);
    await expect(page.locator("html")).toHaveAttribute("data-theme", theme);
    expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  }
});

test("article works without JavaScript at 320 px", async ({ browser }) => {
  if (!article)
    return test.skip(
      true,
      "Only the publication index is available in this export.",
    );
  const context = await browser.newContext({
    baseURL: test.info().project.use.baseURL,
    viewport: { width: 320, height: 700 },
    javaScriptEnabled: false,
  });
  try {
    const page = await context.newPage();
    await page.goto(path);
    await expect(
      page.getByRole("heading", { name: article.title }),
    ).toBeVisible();
    await expect(page.locator("pre code")).toBeVisible();
    await expect(page.getByRole("button", { name: "Copy code" })).toHaveCount(
      0,
    );
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(320);
  } finally {
    await context.close();
  }
});

test("Markdown escapes executable markup and keeps repeated headings linkable", () => {
  const source = [
    "## Replay",
    "## Replay",
    '<img src=x onerror="alert(1)">',
    "[Unsafe link](javascript:alert%281%29)",
  ].join("\n\n");
  const { html, headings } = renderArticle(source);
  expect(headings.map(({ id }) => id)).toEqual([
    "article-replay",
    "article-replay-2",
  ]);
  expect(html).toContain("&lt;img");
  expect(html).not.toContain("<img");
  expect(html).not.toContain("href=");
});

test("featured and archive visibility follows the published collection", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (error) => errors.push(error.message));
  await page.goto(blogPath);
  const published = publishedArticles();
  const latest = published[0];
  const featured = page.getByRole("region", { name: "Featured article" });
  if (latest) {
    await expect(
      featured.getByRole("link", { name: latest.title }),
    ).toBeVisible();
  } else {
    await expect(featured).toHaveCount(0);
    await expect(
      page.getByText("No articles have been published yet."),
    ).toBeVisible();
  }
  const archive = page.getByRole("region", { name: "Published articles" });
  const entries = archive.locator("[data-article-category]");
  await expect(entries).toHaveCount(Math.max(0, published.length - 1));
  const category = archive.getByRole("combobox", { name: "Category" });
  if (
    published.length < 7 ||
    new Set(published.slice(1).map((item) => item.category)).size < 2
  ) {
    await expect(category).toHaveCount(0);
  } else {
    const selected = published[1].category;
    await expect(category).toBeVisible();
    await category.selectOption(selected);
    await expect(
      archive.locator("[data-article-category]:visible"),
    ).toHaveCount(
      published.slice(1).filter((entry) => entry.category === selected).length,
    );
    await category.selectOption("");
    await expect(
      archive.locator("[data-article-category]:visible"),
    ).toHaveCount(published.length - 1);
  }
  expect((await new AxeBuilder({ page }).analyze()).violations).toEqual([]);
  expect(errors).toEqual([]);
});

test("metadata rejects wrong storage status, invalid dates and slug mismatches", () => {
  const draft = `---
title: Temporary example
slug: example
description: A synthetic test article.
category: Test
tags: [Testing]
caseStudies: []
status: draft
---
Example body.`;
  expect(parseArticle(draft, "example.md", "draft").status).toBe("draft");
  expect(() => parseArticle(draft, "other.md", "draft")).toThrow(
    /filename and slug/,
  );
  expect(() => parseArticle(draft, "example.md", "published")).toThrow(
    /status must match/,
  );
  const undated = draft.replace("status: draft", "status: published");
  expect(() => parseArticle(undated, "example.md", "published")).toThrow(
    /publishedAt/,
  );
  const reversed = undated.replace(
    "status: published",
    "status: published\npublishedAt: 2026-12-01\nupdatedAt: 2026-11-30",
  );
  expect(() => parseArticle(reversed, "example.md", "published")).toThrow(
    /Updated date/,
  );
});
