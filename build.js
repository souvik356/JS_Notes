// Builds the website and the PDF into dist/ from the Markdown files in notes/.
//   npm run build        website + PDF
//   npm run build:html   website only (faster while editing)
const fs = require("fs");
const path = require("path");
const { pathToFileURL } = require("url");
const { Marked } = require("marked");
const hljs = require("highlight.js");

const DIST = path.join(__dirname, "dist");
const PDF_NAME = "javascript-notes.pdf";
const SITE = "JavaScript Interview Notes";
const AUTHOR = "Souvik Roy";
// Set automatically by GitHub Actions, so the link always points at the repo being published.
const REPO = process.env.GITHUB_REPOSITORY
  ? `https://github.com/${process.env.GITHUB_REPOSITORY}`
  : "";

// Sidebar and home page sections: [title, first lecture, last lecture]
const GROUPS = [
  ["How JavaScript runs", 1, 6],
  ["Scope and closures", 7, 12],
  ["Functions and the event loop", 13, 17],
  ["Functional programming", 18, 19],
  ["Async JavaScript", 20, 24],
  ["Understanding this", 25, 25],
];

const esc = (s) =>
  String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);
const unesc = (s) =>
  s
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&amp;/g, "&");
const plain = (html) => unesc(html.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();
const slugify = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "section";

// Reads width and height so the page does not jump while images load.
function imageSize(file) {
  const svg = fs.readFileSync(file, "utf8").match(/<svg[^>]* width="(\d+)" height="(\d+)"/);
  if (!svg) throw new Error(`${file} must be an SVG with a width and height`);
  return [svg[1], svg[2]];
}

function readLecture(file) {
  const source = fs.readFileSync(path.join(__dirname, "notes", file), "utf8");
  const first = source.match(/^# (\d+)\. (.+)\n/);
  if (!first) throw new Error(`${file} must start with "# <number>. <title>"`);

  const slug = file.replace(/\.md$/, "");
  const headings = [];
  const used = new Set();
  const marked = new Marked({
    renderer: {
      heading({ tokens, depth }) {
        const html = this.parser.parseInline(tokens);
        const text = plain(html);
        const base = slugify(text);
        let id = base;
        for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
        used.add(id);
        headings.push({ id, text, depth });
        return `<h${depth} id="${id}">${html}<a class="anchor" href="#${id}" aria-label="Link to this section">#</a></h${depth}>\n`;
      },
      code({ text, lang }) {
        if (lang === "text") return `<div class="output"><p>Output</p><pre>${esc(text)}</pre></div>\n`;
        const language = hljs.getLanguage(lang) ? lang : "js";
        const { value } = hljs.highlight(text, { language, ignoreIllegals: true });
        return `<div class="code"><pre><code>${value}</code></pre></div>\n`;
      },
      image({ href, text }) {
        const src = href.replace(/^\.\.\//, "");
        const [w, h] = imageSize(path.join(__dirname, src));
        return `<a class="figure" href="${esc(src)}"><img src="${esc(src)}" alt="${esc(text)}" width="${w}" height="${h}" loading="lazy"></a>`;
      },
      table(token) {
        const row = (cells, tag) =>
          `<tr>${cells.map((c) => `<${tag}>${this.parser.parseInline(c.tokens)}</${tag}>`).join("")}</tr>`;
        return `<div class="table"><table><thead>${row(token.header, "th")}</thead><tbody>${token.rows
          .map((r) => row(r, "td"))
          .join("")}</tbody></table></div>\n`;
      },
      html({ text }) {
        return /^\s*<(br|hr)\s*\/?>\s*$/i.test(text) ? "" : text;
      },
    },
  });

  const html = marked.parse(source.slice(first[0].length));
  const title = plain(marked.parseInline(first[2]));
  return { n: Number(first[1]), title, titleHtml: marked.parseInline(first[2]), slug, url: `${slug}.html`, html, headings };
}

const icon = (d) =>
  `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const ICONS = {
  menu: icon('<path d="M4 7h16M4 12h16M4 17h16"/>'),
  search: icon('<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>'),
  theme: icon('<circle cx="12" cy="12" r="8.5"/><path d="M12 3.5a8.5 8.5 0 0 1 0 17z" fill="currentColor"/>'),
};

const footer = `<footer class="foot"><div>
  <p><strong>Prepared by ${AUTHOR}</strong></p>
  <p>Based on the <a href="https://www.youtube.com/playlist?list=PLlasXeu85E9cQ32gLCvAvr9vNaUccPVNP">Namaste JavaScript</a> series by Akshay Saini. This is an independent study resource.</p>
  ${REPO ? `<p><a href="${REPO}">Source code and corrections on GitHub</a></p>` : ""}
</div></footer>`;

function page({ title, description, body, cls, script = "" }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">
<meta name="author" content="${AUTHOR}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:type" content="website">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="style.css">
<script>try{const t=localStorage.getItem("theme");if(t)document.documentElement.dataset.theme=t}catch{}</script>
</head>
<body class="${cls}">
<a class="skip" href="#main">Skip to content</a>
<header class="top">
  ${cls === "lecture" ? `<button id="menu" class="icon" aria-label="All lectures" aria-expanded="false" aria-controls="side">${ICONS.menu}</button>` : ""}
  <a class="brand" href="index.html"><span class="logo" aria-hidden="true">JS</span><span class="name">${SITE}</span></a>
  <button id="search-open" class="search-btn" aria-label="Search the notes">${ICONS.search}<span>Search</span><kbd>/</kbd></button>
  <button id="theme" class="icon" aria-label="Switch between light and dark">${ICONS.theme}</button>
</header>
${body}
${footer}
<dialog id="search" aria-label="Search the notes">
  <div class="search-bar"><input id="q" type="search" placeholder="Search, e.g. closure or event loop" autocomplete="off" aria-label="Search the notes"><button id="search-close">Close</button></div>
  <div id="results" aria-live="polite"></div>
</dialog>
${script}<script src="app.js"></script>
</body>
</html>
`;
}

const inGroup = (lectures, [, from, to]) => lectures.filter((l) => l.n >= from && l.n <= to);

function lecturePage(l, i, all) {
  const prev = all[i - 1];
  const next = all[i + 1];
  const group = GROUPS.find(([, from, to]) => l.n >= from && l.n <= to)[0];
  const toc = l.headings.filter((h) => h.depth <= 3);
  const side = GROUPS.map(
    (g) => `<h2>${g[0]}</h2><ul>${inGroup(all, g)
      .map((x) => `<li><a href="${x.url}" data-n="${x.n}"${x === l ? ' aria-current="page"' : ""}><span class="num">${x.n}</span>${esc(x.title)}</a></li>`)
      .join("")}</ul>`,
  ).join("");

  return page({
    title: `${l.title} | ${SITE}`,
    description: `Lecture ${l.n} of ${all.length}: ${l.title}. Notes prepared by ${AUTHOR}.`,
    cls: "lecture",
    body: `<div class="layout">
<nav id="side" aria-label="Lectures">${side}</nav>
<main id="main" data-n="${l.n}">
  <p class="crumb">${group}, lecture ${l.n} of ${all.length}</p>
  <h1>${l.titleHtml}</h1>
  ${toc.length > 1 ? `<details class="toc-inline"><summary>On this page</summary>${tocList(toc)}</details>` : ""}
  <article>${l.html}</article>
  <div class="done"><button id="done" aria-pressed="false">Mark as read</button><span id="progress"></span></div>
  <nav class="pager" aria-label="Previous and next lecture">
    ${prev ? `<a href="${prev.url}" rel="prev"><small>Previous</small>${esc(prev.title)}</a>` : "<span></span>"}
    ${next ? `<a href="${next.url}" rel="next"><small>Next</small>${esc(next.title)}</a>` : `<a href="index.html"><small>Finished</small>Back to all lectures</a>`}
  </nav>
</main>
${toc.length > 1 ? `<aside class="toc" aria-label="On this page"><h2>On this page</h2>${tocList(toc)}</aside>` : ""}
</div>`,
  });
}

const tocList = (toc) =>
  `<ul>${toc.map((h) => `<li><a href="#${h.id}">${esc(h.text)}</a></li>`).join("")}</ul>`;

function homePage(all) {
  const questions = all.flatMap((l) =>
    l.headings
      .filter((h) => /^Q\d*:/.test(h.text))
      .map((h) => ({ text: h.text.replace(/^Q\d*:\s*/, ""), url: `${l.url}#${h.id}` })),
  );
  const description = `${all.length} JavaScript lectures for interview preparation: execution context, closures, the event loop, promises, async/await and this. Prepared by ${AUTHOR}.`;
  return page({
    title: SITE,
    description,
    cls: "home",
    body: `<main id="main">
<section class="hero"><div class="wrap">
  <div class="intro">
    <h1>${SITE}</h1>
    <p class="lead">Understand how JavaScript really works before your interview. ${all.length} short lectures, from execution context to promises.</p>
    <p class="actions"><a class="btn" id="start" href="${all[0].url}">Start reading</a><a class="btn ghost" href="${PDF_NAME}">Download PDF</a></p>
    <p class="by">Prepared by <strong>${AUTHOR}</strong></p>
  </div>
  <div class="loop" role="group" aria-label="Event loop demonstration">
    <p class="ask">What does this print?</p>
    <pre id="loop-code"></pre>
    <div class="lanes">
      <div><h2>Call stack</h2><div id="lane-stack"></div></div>
      <div><h2>Microtask queue</h2><div id="lane-micro"></div></div>
      <div><h2>Callback queue</h2><div id="lane-task"></div></div>
      <div><h2>Console</h2><div id="lane-out"></div></div>
    </div>
    <p id="loop-note" aria-live="polite"></p>
    <p class="loop-actions"><button id="loop-next">Next step</button><button id="loop-reset">Restart</button><a href="${all[14].url}">Read about the event loop</a></p>
  </div>
</div></section>
<section class="wrap lectures" aria-labelledby="lectures">
  <div class="head"><h2 id="lectures">Lectures</h2><p id="progress"></p></div>
  <div class="groups">${GROUPS.map(
    (g) => `<div><h3>${g[0]}</h3><ul>${inGroup(all, g)
      .map((l) => `<li><a href="${l.url}" data-n="${l.n}"><span class="num">${l.n}</span>${esc(l.title)}</a></li>`)
      .join("")}</ul></div>`,
  ).join("")}</div>
</section>
<section class="questions"><div class="wrap">
  <h2>Quick interview questions</h2>
  <p>Try to answer each one out loud, then open it to check.</p>
  <ul>${questions.map((q) => `<li><a href="${q.url}">${esc(q.text)}</a></li>`).join("")}</ul>
</div></section>
</main>`,
  });
}

// One entry per section, so a search result opens at the right heading.
function searchIndex(all) {
  return all.flatMap((l) =>
    l.html.split(/(?=<h[1-6] id=")/).map((part) => {
      const id = part.match(/^<h[1-6] id="([^"]+)"/)?.[1];
      const heading = id && l.headings.find((h) => h.id === id).text;
      const text = plain(part.replace(/^<h[1-6].*?<\/h[1-6]>/s, "").replace(/<\/(p|li|div|h\d)>/g, " "));
      return { n: l.n, t: l.title, h: heading || "", u: l.url + (id ? `#${id}` : ""), x: text };
    }),
  );
}

async function buildPdf(all) {
  const puppeteer = require("puppeteer");
  const file = path.join(DIST, "print.html");
  // Heading ids repeat across lectures, so they are dropped here.
  const lectures = all
    .map((l) => `<section><h1 id="lecture-${l.n}">${l.n}. ${l.titleHtml}</h1>${l.html
      .replace(/<a class="anchor".*?<\/a>/g, "")
      .replace(/<h(\d) id="[^"]*"/g, "<h$1")
      .replace(/ loading="lazy"/g, "")
      .replace(/<a class="figure"[^>]*>(.*?)<\/a>/g, "$1")}</section>`)
    .join("");
  fs.writeFileSync(
    file,
    `<!DOCTYPE html><html lang="en" data-theme="light"><head><meta charset="utf-8"><title>${SITE}</title><link rel="stylesheet" href="style.css"></head><body class="print">
<div class="cover"><span class="logo">JS</span><h1>${SITE}</h1><p>25 lectures, from execution context to promises</p><p><strong>Prepared by ${AUTHOR}</strong></p>
<p class="credit">Based on the Namaste JavaScript series by Akshay Saini.</p></div>
<div class="contents"><h1>Contents</h1><ol>${all.map((l) => `<li><a href="#lecture-${l.n}">${esc(l.title)}</a></li>`).join("")}</ol></div>
<main><article>${lectures}</article></main></body></html>`,
  );

  // GitHub's Linux runners cannot start Chrome's sandbox.
  const browser = await puppeteer.launch({ args: process.env.CI ? ["--no-sandbox"] : [] });
  try {
    const tab = await browser.newPage();
    await tab.goto(pathToFileURL(file).href, { waitUntil: "load" });
    await tab.evaluate(() => document.fonts.ready.then(() => true));
    await tab.pdf({
      path: path.join(DIST, PDF_NAME),
      format: "A4",
      printBackground: true,
      margin: { top: "18mm", bottom: "18mm", left: "16mm", right: "16mm" },
      displayHeaderFooter: true,
      headerTemplate: "<span></span>",
      footerTemplate: `<div style="width:100%;font:8px sans-serif;color:#666;padding:0 16mm;display:flex;justify-content:space-between"><span>Prepared by ${AUTHOR}</span><span class="pageNumber"></span></div>`,
    });
  } finally {
    await browser.close();
    fs.rmSync(file);
  }
}

async function main() {
  const lectures = fs.readdirSync(path.join(__dirname, "notes")).filter((f) => f.endsWith(".md")).sort().map(readLecture);
  lectures.forEach((l, i) => {
    if (l.n !== i + 1) throw new Error(`${l.slug} is numbered ${l.n} but is lecture ${i + 1}`);
  });

  fs.rmSync(DIST, { recursive: true, force: true });
  fs.mkdirSync(path.join(DIST, "fonts"), { recursive: true });
  fs.cpSync(path.join(__dirname, "site"), DIST, { recursive: true });
  fs.cpSync(path.join(__dirname, "assets"), path.join(DIST, "assets"), { recursive: true });
  fs.copyFileSync(path.join(__dirname, "LICENSE"), path.join(DIST, "LICENSE.txt"));
  for (const font of ["figtree", "jetbrains-mono"]) {
    fs.copyFileSync(
      path.join(__dirname, `node_modules/@fontsource-variable/${font}/files/${font}-latin-wght-normal.woff2`),
      path.join(DIST, "fonts", `${font}.woff2`),
    );
  }

  fs.writeFileSync(path.join(DIST, "index.html"), homePage(lectures));
  lectures.forEach((l, i) => fs.writeFileSync(path.join(DIST, l.url), lecturePage(l, i, lectures)));
  fs.writeFileSync(path.join(DIST, "search-index.js"), `window.SEARCH_INDEX=${JSON.stringify(searchIndex(lectures))}`);
  console.log(`Built ${lectures.length} lectures into dist/`);

  if (!process.argv.includes("--no-pdf")) {
    await buildPdf(lectures);
    console.log(`Built dist/${PDF_NAME}`);
  }
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
