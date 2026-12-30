# 18. Higher-Order Functions

A **higher-order function** is a function that does at least one of these two things:

1. It takes another function as an argument.
2. It returns a function.

```js
function sayHi() {
  console.log("Hi");
}

function runTwice(task) {
  task();
  task();
}

runTwice(sayHi);
```

```text
Hi
Hi
```

Here, `runTwice` is the higher-order function, and `sayHi` is the callback function.

## Why are they useful?

Let us take an example that is asked in interviews. We have the radius of some circles, and we have to find the area of each one.

```js
const radius = [1, 2, 3];

function calculateArea(list) {
  const output = [];
  for (let i = 0; i < list.length; i++) {
    output.push(3 * list[i] * list[i]);
  }
  return output;
}

console.log(calculateArea(radius));
```

```text
[3, 12, 27]
```

(We are using `3` in place of pi, to keep the numbers simple. In real code, use `Math.PI`.)

Now the interviewer asks for the circumference also. A beginner will copy the full function and change one line. Then the same for the diameter. Soon, we have three functions which are almost the same.

This breaks the **DRY** rule, which means **Don't Repeat Yourself**.

## The better way

Only the formula is different. So, take the formula out and pass it as a function.

```js
const radius = [1, 2, 3];

const area = (r) => 3 * r * r;
const circumference = (r) => 2 * 3 * r;
const diameter = (r) => 2 * r;

function calculate(list, formula) {
  const output = [];
  for (let i = 0; i < list.length; i++) {
    output.push(formula(list[i]));
  }
  return output;
}

console.log(calculate(radius, area));
console.log(calculate(radius, circumference));
console.log(calculate(radius, diameter));
```

```text
[3, 12, 27]
[6, 12, 18]
[2, 4, 6]
```

- `calculate` only knows how to go through the list. It is a higher-order function.
- `area`, `circumference` and `diameter` only know their own formula.
- For a new formula, we add one small function. We need not touch `calculate`.

This way of using small functions together is a big part of **functional programming**.

## You just made your own map

Our `calculate` function does the same work as the built-in `map`.

```js
const radius = [1, 2, 3];
const area = (r) => 3 * r * r;

console.log(radius.map(area));
```

```text
[3, 12, 27]
```

Interviewers may ask you to write your own `map`. This is called a **polyfill**. To call it on any array, we add it to `Array.prototype`. Inside it, `this` is the array.

```js
Array.prototype.myMap = function (formula) {
  const output = [];
  for (let i = 0; i < this.length; i++) {
    output.push(formula(this[i], i, this));
  }
  return output;
};

console.log([1, 2, 3].myMap((n) => n * 10));
```

```text
[10, 20, 30]
```

In interviews this is fine. In real projects, do not add your own methods to `Array.prototype`, as it can clash with other code.

## Interview questions

### Q: What is a higher-order function?

A function that takes another function as an argument, or returns a function, or does both. `map`, `filter` and `reduce` are common examples.

### Q: What is the difference between a higher-order function and a callback function?

The higher-order function receives the other function. The function which is passed to it is the callback.

### Q: How do you write a polyfill for map?

Add a method to `Array.prototype`. Loop over `this`, call the given function on each item, put the results in a new array and return it.
