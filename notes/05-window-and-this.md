# 5. The Shortest JavaScript Program, window and this

What is the shortest JavaScript program? It is an **empty file**!

Even if the file has no code, JavaScript still does some work when it runs in a browser:

1. It creates the global execution context.
2. It gives you a global object called `window`.
3. It sets up `this`, which points to `window` at the global level.

You can try it. Open the browser console on any page, type `window` and press Enter. You will see a big object full of ready-made functions, like `setTimeout` and `alert`.

## this and window are the same at the global level

```js
console.log(this === window);
```

```text
true
```

## What is the global space?

Any code that is not inside a function or a block is in the **global space**. When you create a global variable with `var`, or a normal function, it is attached to `window`.

```js
var fruit = "mango";

console.log(fruit);
console.log(window.fruit);
console.log(this.fruit);
```

```text
mango
mango
mango
```

All three lines read the same variable. If you do not write `window`, JavaScript will still find it.

Variables inside a function are not attached to `window`:

```js
function shop() {
  var item = "pen";
}

shop();
console.log(window.item);
```

```text
undefined
```

## let and const are different

Global variables made with `let` and `const` are **not** attached to `window`.

```js
let subject = "Maths";

console.log(subject);
console.log(window.subject);
```

```text
Maths
undefined
```

## The name changes outside the browser

JavaScript runs in other places also, and there the global object may have a different name.

| Where the code runs | Global object |
| --- | --- |
| Browser | `window` |
| Node.js | `global` |
| Anywhere | `globalThis` |

`globalThis` is the safe choice, as it works everywhere.

## Interview questions

### Q: What is the shortest JavaScript program?

An empty file. The JavaScript engine still creates the global execution context, and in a browser you still get `window` and `this`.

### Q: What is window?

It is the global object in a browser. It holds browser features like `setTimeout` and `document`. Global `var` variables and functions are also attached to it.
