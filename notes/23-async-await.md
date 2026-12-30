# 23. async and await

`async` and `await` are a simpler way to work with promises. The code looks like normal step-by-step code, so it is easy to read.

## What is async?

When you write `async` before a function, that function **always returns a promise**. Even if you return a simple string, JavaScript puts it inside a promise.

```js
async function getName() {
  return "Asha";
}

const result = getName();
console.log(result instanceof Promise);

result.then((name) => console.log(name));
```

```text
true
Asha
```

If you return a promise from an `async` function, you will still get only one promise to handle. There is no promise inside a promise.

## What is await?

`await` is written before a promise. It pauses the `async` function until the promise is settled, and then gives you the value.

```js
const p = new Promise((resolve) => {
  setTimeout(() => resolve("Data is here"), 3000);
});

async function showData() {
  const value = await p;
  console.log(value);
  console.log("After await");
}

showData();
```

```text
Data is here
After await
```

Both lines are printed after 3 seconds. The line after `await` waits for its turn.

You can use `await` only inside an `async` function, or at the top level of a module. If you use it in a normal function, you get a `SyntaxError`.

## Compare with .then

```js
const p = new Promise((resolve) => {
  setTimeout(() => resolve("Data is here"), 3000);
});

function showData() {
  p.then((value) => console.log(value));
  console.log("This line does not wait");
}

showData();
```

```text
This line does not wait
Data is here
```

With `.then`, the code below it runs immediately. With `await`, the code below it inside the same function runs later.

## Is JavaScript really waiting?

**No.** JavaScript never sits and waits. Only that one function is paused.

```js
async function cook() {
  console.log("Put rice on the stove");
  await new Promise((resolve) => setTimeout(resolve, 5000));
  console.log("Rice is ready");
}

cook();
console.log("Meanwhile, cut the vegetables");
```

```text
Put rice on the stove
Meanwhile, cut the vegetables
Rice is ready
```

This is what happens inside:

1. `cook()` goes to the call stack and prints the first line.
2. At `await`, the function is paused and it is **removed from the call stack**.
3. The call stack is free, so the other code runs. The page does not freeze.
4. After 5 seconds, the promise is settled. `cook` comes back to the call stack and continues from the same place.

## A popular interview question

Here, `p1` takes 10 seconds and `p2` takes 5 seconds. How much time will it take in total?

```js
const p1 = new Promise((resolve) => {
  setTimeout(() => resolve("p1 done"), 10000);
});
const p2 = new Promise((resolve) => {
  setTimeout(() => resolve("p2 done"), 5000);
});

async function run() {
  console.log("Start");
  console.log(await p1);
  console.log(await p2);
}

run();
```

```text
Start
p1 done
p2 done
```

The answer is **10 seconds**, not 15. Both timers start as soon as the promises are **created**. `await` does not begin the work. It just waits for the result.

After 10 seconds, `p1` is done. By that time, `p2` is already ready, so both lines are printed almost together.

If `p1` takes 5 seconds and `p2` takes 10 seconds, then `p1 done` comes at 5 seconds and `p2 done` comes at 10 seconds.

## How to run them one after another

Create the second promise only after the first one is done. For this, put the promise inside a function.

```js
function wait(name, time) {
  return new Promise((resolve) => {
    setTimeout(() => resolve(name + " done"), time);
  });
}

async function run() {
  console.log(await wait("First", 10000));
  console.log(await wait("Second", 5000));
}

run();
```

```text
First done
Second done
```

Now it takes 15 seconds, because the second timer starts only after the first one is over.

## A real example with fetch

There are two `await` lines here. The first one waits for the response, and the second one waits for the body to be read and converted from JSON.

```js
async function getUser() {
  const response = await fetch("https://api.github.com/users/octocat");
  const user = await response.json();
  console.log(user.name);
}

getUser();
```

## Error handling

With `async` and `await`, we use the normal `try...catch`.

```js
function getMarks() {
  return Promise.reject(new Error("Server is down"));
}

async function showMarks() {
  try {
    const marks = await getMarks();
    console.log(marks);
  } catch (error) {
    console.log("Please try later: " + error.message);
  }
}

showMarks();
```

```text
Please try later: Server is down
```

An `async` function returns a promise, so you can also write `showMarks().catch(...)` outside.

One thing to remember about `fetch`: it is rejected only when the network fails. For a 404 or 500 error, it is still fulfilled. So, check `response.ok` also.

```js
async function getUser() {
  const response = await fetch("https://api.github.com/users/octocat");
  if (!response.ok) {
    throw new Error("Request failed: " + response.status);
  }
  return response.json();
}
```

## async/await or .then?

Both do the same work. `async/await` is built on top of promises, and people call it **syntactic sugar**, which means a sweeter way to write the same thing. In most cases `async/await` is easier to read, so prefer it.

## Interview questions

### Q: What does an async function return?

It always returns a promise. If you return a normal value, it is put inside a fulfilled promise. If you throw an error, the promise is rejected.

### Q: Does await block the main thread?

No. It pauses only that `async` function and takes it out of the call stack. The other code can run in the meantime.

### Q: How do you handle errors with async and await?

Put the `await` line inside `try...catch`, or use `.catch` on the promise returned by the `async` function.
