# 20. Callback Hell

Callbacks have a good side and a bad side.

- **Good side:** they let us do async work in JavaScript.
- **Bad side:** they can give us two problems, called **callback hell** and **inversion of control**.

You must understand these two problems before learning promises.

## The good side

```js
console.log("Order placed");

setTimeout(function () {
  console.log("Food delivered");
}, 5000);

console.log("Watching TV");
```

```text
Order placed
Watching TV
Food delivered
```

JavaScript did not stop for 5 seconds. The callback ran later, when it was time.

## Problem 1: callback hell

Think of an online shopping website. After the user clicks "Buy", these steps have to happen in order:

1. Create the order.
2. Take the payment.
3. Show the order summary.
4. Update the wallet.

Each step takes some time, and the next step can start only after the previous one is over. With callbacks, the code looks like this:

```js
function step(name, callback) {
  setTimeout(function () {
    console.log(name);
    callback();
  }, 1000);
}

step("Order created", function () {
  step("Payment done", function () {
    step("Summary shown", function () {
      step("Wallet updated", function () {
        console.log("All done");
      });
    });
  });
});
```

```text
Order created
Payment done
Summary shown
Wallet updated
All done
```

The code works, but see its shape. It is growing towards the right side, not downwards. If we add error handling also, it becomes very hard to read and change.

This is called **callback hell**. It is also called the **pyramid of doom**, because of its triangle shape.

## Problem 2: inversion of control

When you pass a callback, you give the control of your code to another function.

```js
function createOrder(cart, callback) {
  // Suppose another team wrote this function
  console.log("Order created");
  callback();
  callback(); // A bug: it is called two times!
}

createOrder(["shoes", "kurta"], function () {
  console.log("Payment taken");
});
```

```text
Order created
Payment taken
Payment taken
```

The customer paid two times! Our own code was correct, but we trusted `createOrder` to call our function properly.

What can go wrong?

- It may never call our callback.
- It may call it more than once.
- It may call it too early or too late.

This loss of control is called **inversion of control**. For important work like payments, this is a big risk.

## What is the solution?

**Promises** solve both the problems. We will learn them in the next lecture.

## Interview questions

### Q: What is callback hell?

When many async steps depend on each other, we write callbacks inside callbacks. The code goes deep to the right side and becomes hard to read and maintain.

### Q: What is inversion of control in callbacks?

When we pass our callback to another function, that function decides when, and how many times, to call it. We lose control over that part of our own code.
