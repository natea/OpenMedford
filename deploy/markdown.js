// Render a repository Markdown file as a site page: the trailhead wood bar and nav on top, the
// rendered file on a cream sheet, and links to the raw text and the file on GitHub.
// The Worker calls page() for every request that ends in .md. Add ?raw to get the file as text.

import { Marked } from "marked";

const REPO = "https://github.com/natea/OpenMedford/blob/main";

const NAV = [
  ["/medford/walk/", "Walk"],
  ["/medford/qa/", "Q&amp;A"],
  ["/medford/how-it-was-made/", "How it was made"],
  ["/medford/specs/", "Specs"],
  ["/medford/contact/", "Contact"],
  ["https://github.com/natea/OpenMedford", "GitHub"],
];

const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

// GitHub-style heading ids, so links such as README.md#rebuild-the-snapshot land on the heading.
function slugger() {
  const seen = new Map();
  return (text) => {
    const base = text.toLowerCase().trim().replace(/<[^>]+>/g, "").replace(/&[a-z#0-9]+;/g, "")
      .replace(/[^\p{L}\p{N}\s_-]/gu, "").replace(/\s/g, "-");
    const n = seen.get(base) || 0;
    seen.set(base, n + 1);
    return n ? `${base}-${n}` : base;
  };
}

export function render(md) {
  const slug = slugger();
  let title = "";
  const marked = new Marked({ gfm: true });
  marked.use({
    renderer: {
      heading({ tokens, depth }) {
        const html = this.parser.parseInline(tokens);
        const plain = html.replace(/<[^>]+>/g, "");
        if (depth === 1 && !title) title = plain;
        return `<h${depth} id="${esc(slug(plain))}">${html}</h${depth}>\n`;
      },
    },
  });
  // Wide tables scroll inside the sheet instead of widening the page.
  const body = marked.parse(md.replace(/^\uFEFF/, ""))
    .replace(/<table>/g, '<div class="md-table"><table>').replace(/<\/table>/g, "</table></div>");
  return { title, body };
}

export function page(path, md) {
  const { title, body } = render(md);
  const name = decodeURIComponent(path.replace(/^\//, ""));
  const nav = NAV.map(([href, label]) => `<li><a href="${href}">${label}</a></li>`).join("\n");
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>${title || esc(name)} · Open Medford</title>
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'self'; img-src 'self' data:">
<meta name="theme-color" content="#5a3b22">
<link rel="icon" href="/medford/home/mark.svg">
<link rel="stylesheet" href="/medford/home/trailhead.css">
<link rel="stylesheet" href="/medford/home/trail-pages.css">
<link rel="stylesheet" href="/medford/home/md-page.css">
</head>
<body>
<a class="skip" href="#main">Skip to the page</a>
<header class="bar topbar">
<a class="name" href="/medford/"><img width="34" height="34" src="/medford/home/mark.svg" alt="">Open Medford</a>
<nav aria-label="Site"><ul>
${nav}
</ul></nav>
</header>
<main id="main" class="sheet md">
<p class="md-source"><code>${esc(name)}</code> · <a href="?raw">Plain text</a> · <a href="${REPO}/${esc(name)}">On GitHub</a></p>
${body}
</main>
</body>
</html>
`;
}
