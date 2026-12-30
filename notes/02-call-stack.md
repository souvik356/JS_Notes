# 2. How JavaScript Code Runs and the Call Stack

When you run a JavaScript program, a **global execution context** is created first. It is the main box in which your whole program runs.

Every execution context is created in two phases:

1. **Memory phase:** JavaScript goes through the code and reserves memory for variables and functions.
2. **Code phase:** JavaScript runs the code line by line.

Let us follow this program step by step.

```js
var price = 50;

function addTax(amount) {
  var total = amount + 5;
  return total;
}

var pen = addTax(price);
var book = addTax(100);

console.log(pen, book);
```

```text
55 105
```

## Phase 1: memory phase

No line has run yet. JavaScript only sets up the names.

- Each `var` variable gets the special value `undefined`.
- The function `addTax` is stored with its full code.

![Memory phase: variables are undefined and addTax holds its full code](../assets/memory-phase.svg)

## Phase 2: code phase

Now the code runs from the top.

1. `price` gets the value `50`.
2. The function definition has nothing to run, so JavaScript moves ahead.
3. `addTax(price)` is a function call. **Every function call creates a new execution context.**

Inside this new context, the same two phases happen again. First, `amount` and `total` get memory. `amount` receives the value `50` that we passed, and `total` starts as `undefined`. Then the code runs and `total` becomes `55`.

![A function call creates a new execution context inside the global one](../assets/function-call-context.svg)

When JavaScript reaches `return total`, the value `55` goes back to the line that called the function, and `pen` becomes `55`. The function's execution context is then removed.

The same thing happens for `addTax(100)`, which returns `105`.

![Final values: pen is 55 and book is 105](../assets/final-values.svg)

## The call stack

One function can call another, and that one can call one more. JavaScript uses the **call stack** to remember where it is.

Think of a pile of plates. You put a new plate on top, and you also remove the top plate first.

- When a function is called, its context goes on top of the stack.
- When the function finishes, its context is removed from the top.
- The global execution context stays at the bottom.

```js
function boilWater() {
  console.log("Water is boiling");
}

function makeChai() {
  console.log("Start");
  boilWater();
  console.log("Chai is ready");
}

makeChai();
```

```text
Start
Water is boiling
Chai is ready
```

![The call stack grows with each call and shrinks when a function finishes](../assets/call-stack.svg)

| Step | Call stack (top is on the right) |
| --- | --- |
| Program starts | Global |
| `makeChai()` is called | Global, makeChai |
| `boilWater()` is called | Global, makeChai, boilWater |
| `boilWater()` finishes | Global, makeChai |
| `makeChai()` finishes | Global |

The call stack is also called the **execution context stack**, **program stack**, **control stack**, **runtime stack** or **machine stack**. All these names mean the same thing.

## What if the stack becomes full?

If a function keeps calling itself without stopping, the stack runs out of space. You get this error: `RangeError: Maximum call stack size exceeded`. People call this a **stack overflow**.

## Interview questions

### Q: What are the two phases of an execution context?

The memory phase and the code phase. In the memory phase, `var` variables get `undefined` and functions are stored fully. In the code phase, the code runs line by line.

### Q: What is the call stack?

It is the place where JavaScript keeps track of running functions. A called function goes on top, and it is removed when it finishes. The last function to enter is the first one to leave.
