# 1. Execution Context

Before running your code, JavaScript prepares a place where the code can run. This place is called the **execution context**.

Think of a kitchen. Before cooking, you need a shelf to keep the ingredients and a stove to cook on. An execution context also has two parts like this.

![An execution context with a memory part and a code part](../assets/execution-context.svg)

| Part | Other name | What it does |
| --- | --- | --- |
| Memory | Variable environment | Stores variables and functions as `name: value` pairs |
| Code | Thread of execution | Runs the code, one line at a time |

## A small example

```js
var city = "Kolkata";

function greet() {
  console.log("Hello from " + city);
}

greet();
```

```text
Hello from Kolkata
```

Here, the memory part stores `city` and `greet`. The code part runs the lines from top to bottom.

## JavaScript is synchronous and single-threaded

These two words come up in almost every interview.

- **Single-threaded** means JavaScript can run only one piece of code at a time.
- **Synchronous** means it goes in order. The next line starts only after the current line is finished.

It is like a ticket counter with only one person working. People stand in one line, and each person is served in turn.

```js
console.log("First");
console.log("Second");
console.log("Third");
```

```text
First
Second
Third
```

You may be thinking, "Then how does JavaScript wait for a timer or an API?" The browser helps with that work. We will see how in lecture 15.

## Interview questions

### Q: What is an execution context?

It is the environment in which JavaScript code runs. It has a memory part, which stores variables and functions, and a code part, which runs the code line by line.

### Q: Is JavaScript single-threaded or multi-threaded?

JavaScript code runs on a single main thread, so one thing happens at a time. The browser can do other work, like timers and network calls, in the background.
