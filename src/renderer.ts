import type { Slide } from "./parser.js";

function mdToHtml(md: string): string {
  let html = md;
  // code blocks
  html = html.replace(/```(\w*)\n([\s\S]*?)```/g, (_, lang, code) => `<pre><code class="language-${lang}">${escape(code)}</code></pre>`);
  // headings
  html = html.replace(/^### (.+)$/gm, "<h3>$1</h3>");
  html = html.replace(/^## (.+)$/gm, "<h2>$1</h2>");
  html = html.replace(/^# (.+)$/gm, "<h1>$1</h1>");
  // bold/italic
  html = html.replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>");
  html = html.replace(/\*(.+?)\*/g, "<em>$1</em>");
  // images
  html = html.replace(/!\[([^\]]*)\]\(([^)]+)\)/g, '<img src="$2" alt="$1" />');
  // links
  html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2">$1</a>');
  // unordered lists
  html = html.replace(/(?:^|\n)((?:- .+\n?)+)/g, (_, block) => {
    const items = block.trim().split("\n").map((l: string) => `<li>${l.replace(/^- /, "")}</li>`).join("");
    return `<ul>${items}</ul>`;
  });
  // paragraphs
  html = html.split("\n\n").map(chunk => {
    if (chunk.startsWith("<") || chunk.trim() === "") return chunk;
    return `<p>${chunk.replace(/\n/g, "<br/>")}</p>`;
  }).join("\n");
  return html;
}

function escape(s: string): string {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
}

export function render(slides: Slide[], title = "Presentation"): string {
  const sections = slides.map(s => {
    const notes = s.notes ? `<aside class="notes">${mdToHtml(s.notes)}</aside>` : "";
    return `<section>\n${mdToHtml(s.content)}\n${notes}\n</section>`;
  }).join("\n");

  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<title>${title}</title>
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/reveal.js@5/dist/reveal.css">
<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/reveal.js@5/dist/theme/black.css">
<style>section { text-align: left; }</style>
</head>
<body>
<div class="reveal"><div class="slides">
${sections}
</div></div>
<script src="https://cdn.jsdelivr.net/npm/reveal.js@5/dist/reveal.js"></script>
<script>Reveal.initialize({ hash: true });</script>
</body>
</html>`;
}