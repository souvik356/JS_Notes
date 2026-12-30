# 14. Callback Functions and Event Listeners

## What is a callback function?

When you pass a function to another function, so that it can be called later, the passed function is called a **callback**.

It is like giving your phone number at a repair shop. You do not wait there. They will "call you back" when the work is over.

```js
function order(food, callback) {
  console.log("Preparing " + food);
  callback();
}

order("dosa", function () {
  console.log("Your order is ready");
});
```

```text
Preparing dosa
Your order is ready
```

## Callbacks help us do async work

JavaScript runs one thing at a time. With callbacks, we can say "do this work later" and move ahead.

```js
setTimeout(function () {
  console.log("Timer is over");
}, 5000);

function x(y) {
  console.log("x");
  y();
}

x(function y() {
  console.log("y");
});
```

```text
x
y
Timer is over
```

`x` and `y` run first. After 5 seconds, the timer's callback comes to the call stack and runs.

## Do not block the main thread

All your code runs through one call stack. This is called the **main thread**. If one function takes 30 seconds, everything else has to wait. Buttons will not work, and the page looks frozen.

So, for slow work like timers and API calls, always use the async way.

## Event listeners

An event listener says, "when the user does this, run this function." That function is also a callback.

```html
<button id="clickMe">Click me</button>
```

```js
document.getElementById("clickMe").addEventListener("click", function () {
  console.log("Button clicked");
});
```

Each time the user clicks, the callback goes to the call stack and runs.

## Counting the clicks with a closure

Suppose we want to count the clicks. We can use a global `count`, but then any code can change it. A closure is better.

```js
function setUpCounter() {
  let count = 0;
  document.getElementById("clickMe").addEventListener("click", function () {
    console.log("Button clicked", ++count);
  });
}

setUpCounter();
```

The callback remembers `count`. It goes up with each click, and nobody outside can change it. 

![Each click runs the callback, which remembers count through a closure](../assets/click-closure.svg)

## Remove the listeners you do not need

Each listener keeps its closure in memory, because the user may click at any time. If a page has many listeners which are not needed, it uses extra memory and may become slow.

So, remove a listener when its work is over.

```js
const button = document.getElementById("clickMe");

function handleClick() {
  console.log("Clicked");
}

button.addEventListener("click", handleClick);
button.removeEventListener("click", handleClick);
```

You must pass the **same function** to both. That is why we gave it a name here. If you want the listener to run only once, you can write `addEventListener("click", handleClick, { once: true })`.

## Interview questions

### Q: What is a callback function?

It is a function passed to another function as an argument, so that it can be called later.

### Q: What does blocking the main thread mean?

It means some code is taking too long on the call stack. Until it finishes, nothing else can run, and the page does not respond.

### Q: Why should we remove event listeners?

A listener and its closure stay in memory while it is attached. Removing the ones we do not need helps the garbage collector free that memory.
