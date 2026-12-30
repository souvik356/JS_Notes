# 11. setTimeout and Closures

This is one of the most asked interview topics. Let us build it slowly.

## JavaScript does not wait

```js
function test() {
  var i = 1;
  setTimeout(function () {
    console.log(i);
  }, 3000);
  console.log("I am not waiting");
}

test();
```

```text
I am not waiting
1
```

Many beginners think JavaScript will wait for 3 seconds at `setTimeout`. It does not.

1. `setTimeout` gives the function to the browser and starts a timer.
2. JavaScript goes to the next line immediately and prints the message.
3. After 3 seconds, the function runs and prints `1`.

By that time, `test` is already finished. The function can still use `i` because it forms a **closure**.

## The famous question

> Print 1 after 1 second, 2 after 2 seconds, and so on up to 5.

Most people write this first:

```js
for (var i = 1; i <= 5; i++) {
  setTimeout(function () {
    console.log(i);
  }, i * 1000);
}
```

```text
6
6
6
6
6
```

We wanted 1 to 5, but we got 6 five times. Why?

- `var` creates only **one** `i` for the whole loop.
- All five functions remember the same `i`, not a copy of its value.
- The loop finishes in no time, much before 1 second. It stops when `i` becomes `6`.
- When the functions run, they all read the same `i`, which is `6`.

## Solution 1: use let

```js
for (let i = 1; i <= 5; i++) {
  setTimeout(function () {
    console.log(i);
  }, i * 1000);
}
```

```text
1
2
3
4
5
```

`let` is block scoped. In every round of the loop, a **new** `i` is created. So, each function remembers its own `i`.

## Solution 2: without let

The interviewer may say, "Now do it using only `var`." Then we make a new variable ourselves, with the help of a function.

```js
for (var i = 1; i <= 5; i++) {
  function printLater(number) {
    setTimeout(function () {
      console.log(number);
    }, number * 1000);
  }
  printLater(i);
}
```

```text
1
2
3
4
5
```

Each call to `printLater` creates a new `number`. So, every timer gets its own separate value.

## Solution 3: pass the value to setTimeout

`setTimeout` can take extra values after the time. It passes them to your function.

```js
for (var i = 1; i <= 3; i++) {
  setTimeout(
    function (number) {
      console.log(number);
    },
    i * 1000,
    i,
  );
}
```

```text
1
2
3
```

## Interview questions

### Q: Why does a var loop with setTimeout print the last value every time?

Because `var` makes one shared variable for the whole loop. When the timers finish, the loop is already over and the variable has its final value.

### Q: How does let fix the setTimeout loop problem?

`let` creates a new variable for every round of the loop. So, each callback remembers a different variable.
