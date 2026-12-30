# 16. Inside the JavaScript Engine

JavaScript runs in browsers, servers, smart watches and many other devices. How is this possible? Each of these has a **JavaScript runtime environment**.

## What is a JavaScript runtime environment?

It is a box which has everything needed to run JavaScript:

- A **JavaScript engine**, which is the main part.
- **APIs** to talk to the outside world.
- The **event loop**.
- The **callback queue** and the **microtask queue**.

A browser is one runtime environment, and Node.js is another. Some APIs are common to both, like `setTimeout` and `console`. Some are different. For example, `document` is there in the browser but not in Node.js.

## What is a JavaScript engine?

It is a **program**, not a machine. It takes the code you wrote and turns it into instructions that the computer can run.

| Engine | Used in |
| --- | --- |
| V8 | Chrome, Edge, Node.js |
| SpiderMonkey | Firefox |
| JavaScriptCore | Safari |

SpiderMonkey came from the first JavaScript engine, which was made by Brendan Eich, the creator of JavaScript.

All engines follow a common rule book called **ECMAScript**. A group called TC39 maintains it. So, the same code works in the same way in every browser.

## The three steps inside the engine

![Code goes through parsing, compilation and execution](../assets/engine-steps.svg)

### 1. Parsing

The engine breaks the code into small pieces called **tokens**. For example, `let a = 7` has the tokens `let`, `a`, `=` and `7`.

Then the tokens are arranged in a tree, called the **Abstract Syntax Tree** (AST). If the code is written wrongly, you get a `SyntaxError` in this step. You can see the tree of your own code at [astexplorer.net](https://astexplorer.net).

### 2. Compilation

There are two old ways to run code:

- An **interpreter** runs the code line by line. It starts fast.
- A **compiler** converts the code first, and then runs it. It starts slowly, but the final code is fast.

Modern JavaScript engines use both. This is called **Just-In-Time (JIT) compilation**. The interpreter starts the code quickly. The compiler watches the code that runs again and again, and makes a faster version of it while the program is running.

So, is JavaScript interpreted or compiled? In modern engines, it is **both**.

### 3. Execution

To run the code, the engine uses two main things:

- **Call stack:** keeps track of the running functions.
- **Memory heap:** the place where objects and functions are stored.

A **garbage collector** frees the memory which is not needed. It uses a method called **mark and sweep**. First, it marks everything that your program can still reach. Then, it sweeps away the rest.

## Google's V8 engine

![V8 pipeline with Ignition and TurboFan](../assets/v8-pipeline.svg)

- **Ignition** is the interpreter. It converts the AST to **bytecode** and runs it.
- **TurboFan** is the optimizing compiler. It converts the most used code to fast **machine code**.
- **Orinoco** is the name of the garbage collector project.

If TurboFan's guess goes wrong, V8 goes back to the bytecode. For example, a function always got numbers and suddenly it gets a string. This going back is called **deoptimization**. That is the red arrow in the picture.

Newer versions of V8 have two more compilers in the middle, named Sparkplug and Maglev. The basic idea is still the same.

## Interview questions

### Q: What is the difference between a JavaScript engine and a runtime environment?

The engine only runs JavaScript code. The runtime environment has the engine and also other things, like Web APIs, the event loop and the queues.

### Q: Is JavaScript interpreted or compiled?

Modern engines use both. An interpreter starts the code quickly, and a JIT compiler makes the frequently used code faster.

### Q: What is mark and sweep?

It is a garbage collection method. The engine marks all the values that can still be reached from the program, and removes the values that are not marked.
