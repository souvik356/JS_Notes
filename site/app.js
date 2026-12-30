const $ = (selector) => document.querySelector(selector);

// Storage can be blocked (private windows), and the site should still work.
const store = {
  get(key, fallback) {
    try {
      return JSON.parse(localStorage.getItem(key)) ?? fallback;
    } catch {
      return fallback;
    }
  },
  set(key, value) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
    } catch {}
  },
};

// Theme. Stored as plain text because the inline script in <head> reads it.
$("#theme").addEventListener("click", () => {
  const root = document.documentElement;
  const current = root.dataset.theme || (matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");
  root.dataset.theme = current === "dark" ? "light" : "dark";
  try {
    localStorage.setItem("theme", root.dataset.theme);
  } catch {}
});

// Reading progress
let read = new Set(store.get("read", []));
const lectureLinks = [...document.querySelectorAll("a[data-n]")];

function showProgress() {
  lectureLinks.forEach((a) => a.classList.toggle("read", read.has(Number(a.dataset.n))));
  $("#progress").textContent = read.size ? `${read.size} of ${lectureLinks.length} read` : "";
  const start = $("#start");
  // Continue after the lecture finished most recently, or from the first unread one.
  const last = [...read].pop();
  const unread = lectureLinks.filter((a) => !read.has(Number(a.dataset.n)));
  const next = unread.find((a) => Number(a.dataset.n) > last) || unread[0];
  if (start && read.size && next) {
    start.href = next.href;
    start.textContent = `Continue with lecture ${next.dataset.n}`;
  }
}

const done = $("#done");
if (done) {
  const n = Number($("#main").dataset.n);
  const label = () => {
    done.setAttribute("aria-pressed", read.has(n));
    done.textContent = read.has(n) ? "Read. Mark as unread" : "Mark as read";
  };
  done.addEventListener("click", () => {
    read = new Set(store.get("read", [])); // another tab may have changed it
    read.has(n) ? read.delete(n) : read.add(n);
    store.set("read", [...read]);
    label();
    showProgress();
  });
  label();
}
showProgress();

// Lecture list on small screens
const menu = $("#menu");
if (menu) {
  const side = $("#side");
  const setMenu = (open) => {
    side.classList.toggle("open", open);
    menu.setAttribute("aria-expanded", open);
    document.body.style.overflow = open ? "hidden" : "";
  };
  menu.addEventListener("click", () => setMenu(!side.classList.contains("open")));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && side.classList.contains("open")) {
      setMenu(false);
      menu.focus();
    }
  });
  matchMedia("(min-width: 901px)").addEventListener("change", () => setMenu(false));

  // Keep the current lecture visible in the sidebar without moving the page.
  const here = side.querySelector("[aria-current]");
  side.scrollTop = here.offsetTop - side.clientHeight / 2;
}

// Copy buttons
document.querySelectorAll(".code").forEach((box) => {
  const button = document.createElement("button");
  button.className = "copy";
  button.textContent = "Copy";
  button.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(box.querySelector("code").textContent);
      button.textContent = "Copied";
    } catch {
      button.textContent = "Copy failed";
    }
    setTimeout(() => (button.textContent = "Copy"), 1500);
  });
  box.append(button);
});

// Highlight the current section in "On this page"
const tocLinks = [...document.querySelectorAll(".toc a")];
if (tocLinks.length) {
  const targets = tocLinks.map((a) => document.getElementById(a.hash.slice(1)));
  let queued = false;
  const update = () => {
    queued = false;
    const index = targets.findLastIndex((t) => t.getBoundingClientRect().top < 120);
    tocLinks.forEach((a, i) => a.classList.toggle("here", i === index));
  };
  addEventListener(
    "scroll",
    () => {
      if (!queued) requestAnimationFrame(update);
      queued = true;
    },
    { passive: true },
  );
  update();
}

// Search. The index is only downloaded when search is first opened.
const dialog = $("#search");
const input = $("#q");
const results = $("#results");
let indexLoading;

function loadIndex() {
  indexLoading ??= new Promise((resolve, reject) => {
    const script = document.createElement("script");
    script.src = "search-index.js";
    script.onload = resolve;
    script.onerror = () => {
      indexLoading = undefined;
      reject();
    };
    document.head.append(script);
  });
  return indexLoading;
}

function message(text) {
  const p = document.createElement("p");
  p.textContent = text;
  results.replaceChildren(p);
}

function highlight(text, words) {
  const pattern = new RegExp(`(${words.map((w) => w.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`, "gi");
  return text.split(pattern).map((part, i) => {
    if (i % 2 === 0) return part;
    const mark = document.createElement("mark");
    mark.textContent = part;
    return mark;
  });
}

function search() {
  const words = input.value.toLowerCase().split(/\s+/).filter(Boolean);
  if (!words.length) return message("Type a topic, keyword or error message.");
  if (!window.SEARCH_INDEX) return message("Loading…");

  const found = window.SEARCH_INDEX.map((entry) => {
    const title = `${entry.t} ${entry.h}`.toLowerCase();
    const text = entry.x.toLowerCase();
    if (!words.every((w) => title.includes(w) || text.includes(w))) return null;
    return { entry, score: words.filter((w) => title.includes(w)).length };
  })
    .filter(Boolean)
    .sort((a, b) => b.score - a.score)
    .slice(0, 20);
  if (!found.length) return message(`Nothing found for “${input.value.trim()}”.`);

  results.replaceChildren(
    ...found.map(({ entry }) => {
      const a = document.createElement("a");
      a.href = entry.u;
      const strong = document.createElement("strong");
      strong.append(...highlight(entry.h || entry.t, words));
      const small = document.createElement("small");
      const at = Math.max(0, Math.min(...words.map((w) => entry.x.toLowerCase().indexOf(w)).filter((i) => i >= 0), entry.x.length) - 40);
      const from = at >= entry.x.length - 40 ? 0 : at;
      small.append(`${entry.n}. ${entry.t}: `, ...highlight((from ? "…" : "") + entry.x.slice(from, from + 130), words));
      a.append(strong, small);
      a.addEventListener("click", () => dialog.close());
      return a;
    }),
  );
}

function openSearch() {
  if (dialog.open) return;
  dialog.showModal();
  input.select();
  search();
  loadIndex().then(search, () => message("Search could not load. Check your connection and try again."));
}

$("#search-open").addEventListener("click", openSearch);
$("#search-close").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (e) => e.target === dialog && dialog.close());
input.addEventListener("input", search);
input.addEventListener("keydown", (e) => {
  if (e.key === "Enter") results.querySelector("a")?.click();
});
document.addEventListener("keydown", (e) => {
  const typing = /^(INPUT|TEXTAREA)$/.test(e.target.tagName);
  if ((e.key === "/" && !typing) || (e.key === "k" && (e.metaKey || e.ctrlKey))) {
    e.preventDefault();
    openSearch();
  }
});

// Event loop demonstration on the home page
if ($("#loop-code")) {
  const code = [
    'console.log("Start");',
    'setTimeout(() => console.log("Timeout"), 0);',
    'Promise.resolve().then(() => console.log("Promise"));',
    'console.log("End");',
  ];
  const T = "timeout callback";
  const P = "promise callback";
  const G = "global code";
  const steps = [
    { line: 0, stack: [G], micro: [], task: [], out: ["Start"], note: "Normal code runs first, one line at a time on the call stack." },
    { line: 1, stack: [G], micro: [], task: [T], out: ["Start"], note: "The timer is 0 ms, but its callback still has to wait in the callback queue." },
    { line: 2, stack: [G], micro: [P], task: [T], out: ["Start"], note: "The promise is already resolved, so its callback goes into the microtask queue." },
    { line: 3, stack: [G], micro: [P], task: [T], out: ["Start", "End"], note: "Both callbacks are waiting. The rest of the normal code finishes first." },
    { line: 2, stack: [P], micro: [], task: [T], out: ["Start", "End", "Promise"], note: "The call stack is free. Microtasks have priority, so the promise callback runs next." },
    { line: 1, stack: [T], micro: [], task: [], out: ["Start", "End", "Promise", "Timeout"], note: "The microtask queue is empty, so the timeout callback finally runs." },
    { line: -1, stack: [], micro: [], task: [], out: ["Start", "End", "Promise", "Timeout"], note: "Done. The order is Start, End, Promise, Timeout." },
  ];
  let step = 0;
  const fill = (id, items) =>
    $(id).replaceChildren(
      ...items.map((text) => {
        const span = document.createElement("span");
        span.textContent = text;
        return span;
      }),
    );
  const draw = () => {
    const s = steps[step];
    fill("#loop-code", code);
    $("#loop-code").children[s.line]?.classList.add("on");
    fill("#lane-stack", s.stack);
    fill("#lane-micro", s.micro);
    fill("#lane-task", s.task);
    fill("#lane-out", s.out);
    $("#loop-note").textContent = s.note;
    $("#loop-next").disabled = step === steps.length - 1;
  };
  $("#loop-next").addEventListener("click", () => {
    step++;
    draw();
  });
  $("#loop-reset").addEventListener("click", () => {
    step = 0;
    draw();
  });
  draw();
}
