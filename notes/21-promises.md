# 21. Promises

> A promise is an object that represents the final result of an async operation. The result may be a success or a failure.

Think of an online order. You pay, and you get an order ID immediately. You do not have the item yet, but you have a promise that it will come. Later, either the item is delivered or the order is cancelled.

## Before and after promises

**With a callback,** we pass our function to `bookTicket` and trust it to call our function properly.

```js
bookTicket(trip, function (ticketId) {
  payFare(ticketId);
});
```

**With a promise,** `bookTicket` gives us an object, and we attach our function to it.

```js
const promise = bookTicket(trip);

promise.then(function (ticketId) {
  payFare(ticketId);
});
```

The code looks almost the same, but there is a big difference. Now the control is with us. JavaScript itself gives these guarantees:

- The attached function runs only when the result is ready.
- It runs **only once**.
- If you attach it late, even after the result has come, it will still run.

So, the inversion of control problem is solved.

## The three states of a promise

| State | Meaning |
| --- | --- |
| `pending` | The work is going on |
| `fulfilled` | The work is done, and we have the value |
| `rejected` | The work failed, and we have the reason |

![A promise goes from pending to fulfilled or rejected](../assets/promise-states.svg)

A promise starts as `pending`. It then becomes `fulfilled` or `rejected`, **only once**. After that, its state and value cannot change. When it is no longer pending, we say the promise is **settled**.

## A real example with fetch

`fetch` gets data from a server and returns a promise. You can run this in your browser console.

```js
const user = fetch("https://api.github.com/users/octocat");

console.log(user); // Promise {<pending>}

user.then(function (response) {
  console.log(response.status); // 200, if everything went well
});
```

The first `console.log` shows `pending`, because the data has not come yet. JavaScript does not wait for it.

Chrome shows two hidden things inside a promise: `[[PromiseState]]`, which is the state, and `[[PromiseResult]]`, which is the value. If you expand the promise in the console later, it may show `fulfilled`, as Chrome shows the latest state when you open it.

## Promise chaining

Promises also solve callback hell. Look at the callback version first:

```js
bookTicket(trip, function (ticketId) {
  payFare(ticketId, function (receipt) {
    sendSms(receipt, function (points) {
      addPoints(points);
    });
  });
});
```

Now see the same steps with promises:

```js
bookTicket(trip)
  .then((ticketId) => payFare(ticketId))
  .then((receipt) => sendSms(receipt))
  .then((points) => addPoints(points));
```

The code goes from top to bottom, and it is easy to read. This is called **promise chaining**.

## A common mistake: forgetting return

What you return from one `.then` goes to the next `.then`. If you use `{ }` and forget `return`, the next one gets `undefined`.

```js
Promise.resolve(10)
  .then(function (n) {
    n * 2; // return is missing
  })
  .then(function (n) {
    console.log(n);
  });
```

```text
undefined
```

With `return`, it works properly:

```js
Promise.resolve(10)
  .then(function (n) {
    return n * 2;
  })
  .then(function (n) {
    console.log(n);
  });
```

```text
20
```

## Interview questions

### Q: What is a promise?

A promise is an object that represents the final completion or failure of an async operation. In simple words, it is a placeholder for a value which will come in the future.

### Q: What are the states of a promise?

Pending, fulfilled and rejected. A promise can be settled only once, and after that it does not change.

### Q: How are promises better than callbacks?

We attach the function to the promise, instead of passing it to someone else's code. It runs only once. Also, chaining keeps the code flat and readable, and one `.catch` can handle the errors of all the steps.
