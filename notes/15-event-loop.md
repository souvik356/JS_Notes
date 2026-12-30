# 15. The Event Loop

JavaScript has one call stack and it cannot wait. Then how do timers, clicks and API calls work? The answer is the **browser** and the **event loop**.

## The browser gives extra powers

The JavaScript engine is only one part of the browser. The browser also has timers, storage, network access, location and many more things.

![The JavaScript engine is one part of the browser](../assets/browser-parts.svg)

JavaScript uses these through **Web APIs**.

| Web API | Use |
| --- | --- |
| `setTimeout()` | Run something after some time |
| DOM APIs, like `document` | Read and change the page |
| `fetch()` | Get data from a server |
| `localStorage` | Save small data in the browser |
| `console` | Print messages |
| `location` | Read or change the page address |

These are **not part of the JavaScript language**. The browser gives them to us through the `window` object. `window.setTimeout()` and `setTimeout()` are the same thing.

## How setTimeout works

```js
console.log("Start");

setTimeout(function cb() {
  console.log("5 seconds are over");
}, 5000);

console.log("End");
```

```text
Start
End
5 seconds are over
```

1. `Start` is printed.
2. `setTimeout` gives `cb` to the browser. The browser starts a timer of 5 seconds.
3. JavaScript does not wait. It prints `End`.
4. The call stack is now empty.

![The browser keeps cb and runs the timer](../assets/timer-running.svg)

After 5 seconds, `cb` does not jump directly to the call stack. It first goes and stands in a line called the **callback queue**.

## What does the event loop do?

The event loop has a simple job. It keeps checking:

- Is the call stack empty?
- Is anything waiting in the queue?

If both answers are yes, it takes the first function from the queue and puts it in the call stack. It is like a security guard at a clinic. When the doctor is free, the guard sends in the next patient.

![cb waits in the callback queue, and the event loop moves it to the call stack](../assets/timer-finished.svg)

## How clicks work

```js
console.log("Start");

const btn = document.getElementById("btn");

btn.addEventListener("click", function cb() {
  console.log("Button clicked");
});

console.log("End");
```

This prints `Start` and `End`. The browser keeps `cb` with the click event. Every time the user clicks, `cb` is added to the callback queue.

![The browser keeps the click callback until the user clicks](../assets/click-waiting.svg)

**Why do we need a queue?** Suppose the user clicks six times quickly. All six callbacks stand in the line, and they run one by one in the same order.

## The microtask queue

There is one more queue, and it has **higher priority**. It is called the **microtask queue**. The callbacks of promises go there.

```js
console.log("Start");

setTimeout(function cbTimer() {
  console.log("Timeout");
}, 0);

Promise.resolve().then(function cbPromise() {
  console.log("Promise");
});

console.log("End");
```

```text
Start
End
Promise
Timeout
```

Both callbacks are ready, but `Promise` comes first, because microtasks are always finished first.

`fetch()` also gives a promise. So, its `.then` callback also goes to the microtask queue. In this picture, `cbFetch` is from `fetch` and `cbTimer` is from `setTimeout`. Suppose both are ready and waiting. Then `cbFetch` runs first.

![cbFetch waits in the microtask queue and cbTimer waits in the callback queue](../assets/microtask-first.svg)

| Queue | Who goes there |
| --- | --- |
| Microtask queue | Promise callbacks, `queueMicrotask()`, `MutationObserver` |
| Callback queue (also called task queue or macrotask queue) | `setTimeout`, `setInterval`, clicks and other events |

A `MutationObserver` is a browser feature that tells you when something changes in the DOM.

## The full rule

1. Run all the normal code first.
2. When the call stack is empty, run **all** the microtasks.
3. Take **one** task from the callback queue and run it.
4. Run all the microtasks again, and then take the next task.

![Normal code first, then all microtasks, then one task, and repeat](../assets/event-loop-order.svg)

## What is starvation?

A microtask can add another microtask, and that one can add one more. If this never stops, the callback queue never gets a chance. This is called **starvation** of the callback queue.

## See it step by step

Let us go through the same program once more. The two callbacks are `cbTimer` for the timer and `cbPromise` for the promise.

**1.** `console.log("Start")` runs.

![Step 1: Start is printed](../assets/loop-step-1.svg)

**2.** `setTimeout` gives `cbTimer` to the browser. The time is 0, so it goes to the callback queue almost immediately.

![Step 2: The browser keeps cbTimer](../assets/loop-step-2.svg)

**3.** The promise is already successful, so `cbPromise` goes to the microtask queue.

![Step 3: cbPromise and cbTimer are both waiting](../assets/loop-step-3.svg)

**4.** `console.log("End")` runs. Both callbacks are still waiting.

![Step 4: End is printed](../assets/loop-step-4.svg)

**5.** The normal code is over. The microtask goes first, so `cbPromise` runs.

![Step 5: Promise is printed](../assets/loop-step-5.svg)

**6.** At last, `cbTimer` runs.

![Step 6: Timeout is printed](../assets/loop-step-6.svg)

## Interview questions

### Q: What is the event loop?

It is the mechanism that watches the call stack and the queues. When the call stack is empty, it moves the waiting callbacks to the call stack, and microtasks go first.

### Q: Which runs first, a promise callback or a setTimeout callback?

If both are ready, the promise callback runs first, because the microtask queue has higher priority.

### Q: Do the callbacks of map and filter go through the event loop?

No. They are normal synchronous callbacks. They run immediately in the call stack. Only async callbacks go through the queues.

### Q: Does setTimeout with 0 ms run immediately?

No. The callback still goes through the queue. It runs only after the current code and all the microtasks are finished.
