import MarkdownIt from "markdown-it";
import highlight from "highlight.js/lib/core";
import java from "highlight.js/lib/languages/java";
import json from "highlight.js/lib/languages/json";
import sql from "highlight.js/lib/languages/sql";
import bash from "highlight.js/lib/languages/bash";

highlight.registerLanguage("java", java);
highlight.registerLanguage("json", json);
highlight.registerLanguage("sql", sql);
highlight.registerLanguage("bash", bash);

type Heading = { id: string; title: string; level: number };

const markdown = new MarkdownIt({
  html: false,
  highlight(source, language) {
    return highlight.getLanguage(language)
      ? highlight.highlight(source, { language, ignoreIllegals: true }).value
      : "";
  },
});

const renderFence = markdown.renderer.rules.fence!;
markdown.renderer.rules.fence = (tokens, index, options, env, renderer) => {
  const token = tokens[index];
  const language = token.info.trim().split(/\s+/)[0];
  const escape = markdown.utils.escapeHtml;
  if (language === "flow") {
    const [caption, ...steps] = token.content
      .trim()
      .split("\n")
      .map((line) => line.trim());
    if (!caption || steps.length < 2 || steps.some((step) => !step)) {
      throw new Error(
        "A flow diagram needs a caption followed by at least two steps.",
      );
    }
    return `<figure class="concept-flow blog-flow"><figcaption>${escape(caption)}</figcaption><ol>${steps.map((step) => `<li>${escape(step)}</li>`).join("")}</ol></figure>\n`;
  }
  if (language === "sequence") {
    const [caption, ...steps] = token.content.trim().split("\n");
    const items = steps.map((step) => {
      const match = /^(.*?)\s*->\s*(.*?)\s*\|\s*(.+)$/.exec(step.trim());
      if (!match || !match[1] || !match[2]) {
        throw new Error("Sequence steps use: Sender -> Receiver | Message.");
      }
      const [, sender, receiver, message] = match.map(escape);
      return `<li><span><strong>${sender}</strong> <span aria-hidden="true">→</span><span class="visually-hidden">to</span> <strong>${receiver}</strong></span><span>${message}</span></li>`;
    });
    if (!caption || items.length < 2)
      throw new Error("A sequence needs a caption and at least two steps.");
    return `<figure class="concept-flow blog-sequence"><figcaption>${escape(caption)}</figcaption><ol>${items.join("")}</ol></figure>\n`;
  }
  const code = renderFence(tokens, index, options, env, renderer);
  return `<div class="code-example" data-code-example><div class="code-toolbar"><span>${escape(language || "Text")}</span></div>${code.replace("<pre>", '<pre tabindex="0" aria-label="Code example">')}</div>\n`;
};

markdown.core.ruler.after("inline", "article_callouts", (state) => {
  for (let index = 0; index < state.tokens.length - 2; index++) {
    const token = state.tokens[index];
    if (token.type !== "blockquote_open") continue;
    const first = state.tokens[index + 2]?.children?.[0];
    const marker =
      first?.type === "text" && /^\[!(NOTE|IMPORTANT)\]\s*/.exec(first.content);
    if (!marker) continue;
    token.attrJoin("class", "technical-callout");
    first.content = `${marker[1] === "NOTE" ? "Note" : "Important"}: ${first.content.slice(marker[0].length)}`;
  }
});

markdown.renderer.rules.table_open = () =>
  '<div class="blog-table" role="group" aria-label="Scrollable article table" tabindex="0"><table>';
markdown.renderer.rules.table_close = () => "</table></div>\n";

export function renderArticle(source: string) {
  const tokens = markdown.parse(source, {});
  const slugs = new Set<string>();
  const headings: Heading[] = [];

  tokens.forEach((token, index) => {
    if (token.type !== "heading_open") return;
    if (token.tag === "h1")
      throw new Error(
        "Article titles belong in front matter. Start Markdown headings at level 2.",
      );
    const title =
      tokens[index + 1].children
        ?.filter(
          (child) => child.type === "text" || child.type === "code_inline",
        )
        .map((child) => child.content)
        .join("") ?? "";
    const base = `article-${
      title
        .toLowerCase()
        .normalize("NFKD")
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "") || "section"
    }`;
    let id = base;
    for (let suffix = 2; slugs.has(id); suffix++) id = `${base}-${suffix}`;
    slugs.add(id);
    token.attrSet("id", id);
    if (title && (token.tag === "h2" || token.tag === "h3")) {
      headings.push({ title, id, level: Number(token.tag.slice(1)) });
    }
  });

  return {
    html: markdown.renderer.render(tokens, markdown.options, {}),
    headings,
  };
}

export function articleReadingMinutes(source: string) {
  const tokens = markdown.parse(source, {});
  const words = tokens
    .filter((token) => token.type === "inline")
    .flatMap((token) => token.children ?? [])
    .filter((child) => child.type === "text" || child.type === "code_inline")
    .reduce(
      (total, child) => total + (child.content.match(/\S+/g)?.length ?? 0),
      0,
    );

  return Math.max(1, Math.ceil(words / 225));
}
