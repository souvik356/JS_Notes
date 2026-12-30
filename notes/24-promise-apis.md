# 24. Promise APIs: all, allSettled, race and any

Many times, we have to make more than one API call together. JavaScript gives us four methods for this.

| Method | Waits for | If something fails |
| --- | --- | --- |
| `Promise.all` | All to succeed | Fails immediately |
| `Promise.allSettled` | All to finish | Still gives you every result |
| `Promise.race` | The first one to finish | Fails if the first one to finish has failed |
| `Promise.any` | The first one to succeed | Fails only if all fail |

First, some words you should know:

- **Settled** means the promise is finished, with success or failure.
- **Fulfilled** means success. People also say "resolved" for this.
- **Rejected** means failure.

In all the examples, we will use these two small helper functions.

```js
const success = (name, time) =>
  new Promise((resolve) => setTimeout(() => resolve(name), time));

const failure = (name, time) =>
  new Promise((resolve, reject) => setTimeout(() => reject(name), time));
```

## Promise.all

Use it when you need **every** result. For example, a page needs both the user details and the orders.

```js
const success = (name, time) =>
  new Promise((resolve) => setTimeout(() => resolve(name), time));

Promise.all([success("A", 3000), success("B", 1000), success("C", 2000)]).then(
  (results) => console.log(results),
);
```

```text
['A', 'B', 'C']
```

- It takes 3 seconds, because the slowest one takes 3 seconds.
- The results come in the **same order** as you passed them, not in the order of finishing.

If any one fails, `Promise.all` fails at that moment. It does not wait for the others. This is called **fail fast**.

```js
const success = (name, time) =>
  new Promise((resolve) => setTimeout(() => resolve(name), time));
const failure = (name, time) =>
  new Promise((resolve, reject) => setTimeout(() => reject(name), time));

Promise.all([success("A", 3000), failure("B failed", 1000), success("C", 2000)])
  .then((results) => console.log(results))
  .catch((error) => console.log(error));
```

```text
B failed
```

This comes after 1 second. The other two calls are not cancelled. They will finish, but their results are ignored.

## Promise.allSettled

Use it when you want all the results, even if some have failed. For example, a dashboard with many separate cards.

```js
const success = (name, time) =>
  new Promise((resolve) => setTimeout(() => resolve(name), time));
const failure = (name, time) =>
  new Promise((resolve, reject) => setTimeout(() => reject(name), time));

Promise.allSettled([success("A", 3000), failure("B failed", 1000)]).then(
  (results) => console.log(results),
);
```

```text
[
  { status: 'fulfilled', value: 'A' },
  { status: 'rejected', reason: 'B failed' }
]
```

It waits for all of them, so it takes 3 seconds. For success you get a `value`, and for failure you get a `reason`.

## Promise.race

It gives the result of the **first promise to settle**. It can be a success or a failure.

```js
const success = (name, time) =>
  new Promise((resolve) => setTimeout(() => resolve(name), time));
const failure = (name, time) =>
  new Promise((resolve, reject) => setTimeout(() => reject(name), time));

Promise.race([success("A", 3000), success("B", 1000), failure("C failed", 2000)])
  .then((result) => console.log(result))
  .catch((error) => console.log(error));
```

```text
B
```

If the fastest one fails, the race also fails:

```js
const success = (name, time) =>
  new Promise((resolve) => setTimeout(() => resolve(name), time));
const failure = (name, time) =>
  new Promise((resolve, reject) => setTimeout(() => reject(name), time));

Promise.race([success("A", 3000), success("B", 5000), failure("C failed", 2000)])
  .then((result) => console.log(result))
  .catch((error) => console.log("Error: " + error));
```

```text
Error: C failed
```

A common use is a time limit. Put your API call in a race with a promise that fails after 5 seconds.

## Promise.any

It gives the result of the **first promise to succeed**. It ignores the failures.

```js
const success = (name, time) =>
  new Promise((resolve) => setTimeout(() => resolve(name), time));
const failure = (name, time) =>
  new Promise((resolve, reject) => setTimeout(() => reject(name), time));

Promise.any([success("A", 3000), success("B", 5000), failure("C failed", 2000)])
  .then((result) => console.log(result))
  .catch((error) => console.log(error));
```

```text
A
```

`C` was the first to finish, but it failed. So, `Promise.any` kept waiting, and `A` won after 3 seconds.

If **all** of them fail, you get an `AggregateError`. All the errors are inside `error.errors`.

```js
const failure = (name, time) =>
  new Promise((resolve, reject) => setTimeout(() => reject(name), time));

Promise.any([failure("A failed", 3000), failure("B failed", 1000)]).catch(
  (error) => {
    console.log(error.name);
    console.log(error.message);
    console.log(error.errors);
  },
);
```

```text
AggregateError
All promises were rejected
['A failed', 'B failed']
```

## Which one should I use?

- Need everything, and one failure spoils it all: `Promise.all`
- Need every result, success or failure: `Promise.allSettled`
- Need the first one to finish, or a time limit: `Promise.race`
- Need any one success, like trying many servers: `Promise.any`

## Interview questions

### Q: What is the difference between Promise.all and Promise.allSettled?

`Promise.all` fails as soon as one promise fails. `Promise.allSettled` waits for all the promises, and gives the status of each one.

### Q: What is the difference between Promise.race and Promise.any?

`Promise.race` takes the first promise to settle, even if it is a failure. `Promise.any` takes the first successful promise and ignores the failures.

### Q: What is an AggregateError?

It is the error given by `Promise.any` when all the promises fail. Its `errors` property has the list of all the errors.
