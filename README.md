# JavaScript Interview Notes

JavaScript notes in simple English for students preparing for interviews: 25 short lectures, from execution context and closures to the event loop, promises and `this`.

**Prepared by Souvik Roy**

The notes are published as a website with search, dark mode, reading progress and a PDF download. You can also read them here on GitHub.

## Lectures

### How JavaScript runs

- [1. Execution Context](./notes/01-execution-context.md)
- [2. How JavaScript Code Runs and the Call Stack](./notes/02-call-stack.md)
- [3. Hoisting in JavaScript](./notes/03-hoisting.md)
- [4. Functions and Variable Environments](./notes/04-functions-and-variable-environments.md)
- [5. The Shortest JavaScript Program, window and this](./notes/05-window-and-this.md)
- [6. undefined vs not defined](./notes/06-undefined-vs-not-defined.md)

### Scope and closures

- [7. Scope, Scope Chain and Lexical Environment](./notes/07-scope-chain.md)
- [8. let, const and the Temporal Dead Zone](./notes/08-let-const-temporal-dead-zone.md)
- [9. Block Scope and Shadowing](./notes/09-block-scope-and-shadowing.md)
- [10. Closures](./notes/10-closures.md)
- [11. setTimeout and Closures](./notes/11-settimeout-and-closures.md)
- [12. Closure Interview Questions](./notes/12-closure-interview-questions.md)

### Functions and the event loop

- [13. First-Class Functions](./notes/13-first-class-functions.md)
- [14. Callback Functions and Event Listeners](./notes/14-callbacks-and-event-listeners.md)
- [15. The Event Loop](./notes/15-event-loop.md)
- [16. Inside the JavaScript Engine](./notes/16-js-engine.md)
- [17. Trust Issues with setTimeout](./notes/17-settimeout-trust-issues.md)

### Functional programming

- [18. Higher-Order Functions](./notes/18-higher-order-functions.md)
- [19. map, filter and reduce](./notes/19-map-filter-reduce.md)

### Async JavaScript

- [20. Callback Hell](./notes/20-callback-hell.md)
- [21. Promises](./notes/21-promises.md)
- [22. Creating Promises, Chaining and Error Handling](./notes/22-promise-chaining-and-errors.md)
- [23. async and await](./notes/23-async-await.md)
- [24. Promise APIs: all, allSettled, race and any](./notes/24-promise-apis.md)

### Understanding this

- [25. The this Keyword](./notes/25-this-keyword.md)

## Run it on your computer

You need [Node.js](https://nodejs.org) 20 or newer.

```bash
npm install
npm run build
```

Then open `dist/index.html`. While editing, `npm run build:html` is faster because it skips the PDF.

| Folder or file | What it holds |
| --- | --- |
| `notes/` | The lectures, one Markdown file each |
| `assets/` | Diagrams used in the lectures, as SVG files |
| `site/` | The website's styles and scripts |
| `build.js` | Turns the notes into the website and PDF |
| `check-notes.js` | Runs the code examples and checks their output |

## Publish on GitHub Pages

In the repository, open **Settings > Pages** and set **Source** to **GitHub Actions**. Every push to `main` then builds and publishes the site.

## Contributing

Found a mistake or a clearer way to explain something? Open an issue, or edit the file in `notes/` and send a pull request. Run `npm test` first. It runs the code examples and checks that they print what the notes say.

## Credits

These notes are based on the [Namaste JavaScript](https://www.youtube.com/playlist?list=PLlasXeu85E9cQ32gLCvAvr9vNaUccPVNP) series by Akshay Saini. This is an independent study resource.
