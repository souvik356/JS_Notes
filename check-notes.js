// Runs the examples in notes/ and checks them against the output printed below them.
//   npm test
// A ```js block followed by a ```text block must print exactly that text.
// Any other ```js block (for example, browser-only code) must at least be valid JavaScript.
const fs = require("fs");
const path = require("path");
const vm = require("vm");
const { inspect } = require("util");

const NOTES = path.join(__dirname, "notes");
const same = (s) => s.replace(/\s+/g, "");

async function run(code) {
  const out = [];
  const timers = [];
  let now = 0;
  const log = (...args) => out.push(args.map((a) => (typeof a === "string" ? a : inspect(a))).join(" "));
  // Timers use a pretend clock, so a 10 second example is checked instantly.
  const context = vm.createContext({
    console: { log },
    setTimeout: (fn, ms = 0, ...args) => void timers.push({ at: now + ms, fn, args }),
    tick: () => ++now,
  });
  vm.runInContext("var window = globalThis; Date.now = tick;", context);

  const attempt = (fn) => {
    try {
      fn();
    } catch (e) {
      out.push(`Uncaught ${e.name}: ${e.message}`);
    }
  };
  const settle = () => new Promise((resolve) => setImmediate(resolve));

  attempt(() => vm.runInContext(code, context, { timeout: 5000 }));
  await settle();
  while (timers.length) {
    timers.sort((a, b) => a.at - b.at);
    const { at, fn, args } = timers.shift();
    now = Math.max(now, at);
    attempt(() => fn(...args));
    await settle();
  }
  return out.join("\n");
}

async function main() {
  let ran = 0;
  let parsed = 0;
  const problems = [];
  for (const file of fs.readdirSync(NOTES).filter((f) => f.endsWith(".md")).sort()) {
    const text = fs.readFileSync(path.join(NOTES, file), "utf8");
    for (const m of text.matchAll(/^```js\n([\s\S]*?)^```\n(?:\n```text\n([\s\S]*?)^```)?/gm)) {
      const where = `notes/${file}:${text.slice(0, m.index).split("\n").length}`;
      if (m[2] === undefined) {
        parsed++;
        try {
          new vm.Script(m[1]);
        } catch (e) {
          problems.push(`${where} ${e.message}`);
        }
        continue;
      }
      ran++;
      const actual = await run(m[1]);
      if (same(actual) !== same(m[2])) problems.push(`${where}\n  notes say:\n${m[2]}\n  really prints:\n${actual}`);
    }
  }
  console.log(`${ran} examples run, ${parsed} browser-only examples checked for syntax, ${problems.length} problems`);
  if (problems.length) {
    console.error(problems.join("\n\n"));
    process.exit(1);
  }
}

main();
