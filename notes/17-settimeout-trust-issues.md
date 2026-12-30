# 17. Trust Issues with setTimeout

Does `setTimeout(cb, 5000)` run `cb` exactly after 5 seconds? **No, not always.** It may take 5 seconds, 6 seconds, or even 10 seconds.

> The time in setTimeout is the minimum waiting time, not the exact time.

## See the problem

This code keeps the call stack busy for 10 seconds, but the timer is only for 5 seconds.

```js
console.log("Start");

setTimeout(function cb() {
  console.log("Callback");
}, 5000);

console.log("End");

// Keep the main thread busy for 10 seconds
const startTime = Date.now();
while (Date.now() - startTime < 10000) {
  // Do nothing, just wait
}

console.log("Long work is over");
```

```text
Start
End
Long work is over
Callback
```

![The timer ends at 5 seconds, but cb runs only at 10 seconds](../assets/late-timer.svg)

Let us see what happened:

1. `Start` is printed.
2. The browser gets `cb` and starts a timer of 5 seconds.
3. `End` is printed.
4. The `while` loop runs for 10 seconds. The call stack is busy.
5. At 5 seconds, the timer is over and `cb` goes to the callback queue. But the call stack is not empty, so it has to wait.
6. At 10 seconds, the loop ends and `Long work is over` is printed. The call stack becomes empty.
7. Now the event loop sends `cb` to the call stack, and `Callback` is printed.

So, the callback came after 10 seconds, not 5.

It is like a train ticket which says 5 o'clock. The train will not leave before 5, but it can be late if the track is busy.

## The first rule of JavaScript

**Keep the main thread free.** There is only one call stack. If you keep it busy, timers, clicks and everything else will be late.

## What if the time is 0?

```js
console.log("Start");

setTimeout(function cb() {
  console.log("Zero timer");
}, 0);

console.log("End");
```

```text
Start
End
Zero timer
```

Even with 0 ms, the callback has to go through the callback queue. It can run only when the call stack is empty.

This is useful at times. If some work is not urgent, you can put it in `setTimeout(..., 0)`. Then the important code runs first.

## Other reasons for delay

- If many timers are nested one inside another, browsers keep a minimum gap of about 4 ms between them.
- If the tab is in the background, browsers slow down its timers to save battery.

## Interview questions

### Q: Does setTimeout guarantee the exact time?

No. It guarantees only the minimum time. The callback runs after that time, when the call stack is empty and its turn comes in the queue.

### Q: Why would we use setTimeout with 0 milliseconds?

To push some work to a later time. The current code finishes first, and then the callback runs.
