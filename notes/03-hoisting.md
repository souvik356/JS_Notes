# 3. Hoisting in JavaScript

Look at this code. We are using the function and the variable **before** the lines where they are written.

```js
sayHello();
console.log(age);

var age = 21;

function sayHello() {
  console.log("Hello, student!");
}
```

```text
Hello, student!
undefined
```

There is no error! This behaviour is called **hoisting**.

> Hoisting means JavaScript knows about your variables and functions before it starts running the code.

## Why does this happen?

Remember the memory phase from lecture 2. Before any line runs:

- `age` gets memory with the value `undefined`.
- `sayHello` gets memory with its full code.

So, when the first line runs, `sayHello` is already there and works properly. `age` is also there, but its value `21` has not been set yet.

People often say that hoisting "moves the code to the top". Nothing really moves. The names are just set up in memory first.

## What if the variable does not exist at all?

```js
console.log(marks);
```

```text
Uncaught ReferenceError: marks is not defined
```

We never created `marks`, so JavaScript has no memory for it. This is different from `undefined`. We will see more about this in lecture 6.

## Be careful with function expressions

When you store a function in a `var` variable, it is hoisted like a variable, not like a function.

```js
console.log(sayBye);
sayBye();

var sayBye = function () {
  console.log("Bye!");
};
```

```text
undefined
Uncaught TypeError: sayBye is not a function
```

In the memory phase, `sayBye` is only `undefined`. Calling `undefined` like a function gives a `TypeError`. The same thing happens with an arrow function stored in a `var`.

## Quick summary

| What you write | Value before its line runs |
| --- | --- |
| `var a = 10` | `undefined` |
| `function a() {}` | The full function |
| `var a = function () {}` | `undefined` |
| `let a` or `const a` | Cannot be used yet, gives a `ReferenceError` (see lecture 8) |

## Interview questions

### Q: What is hoisting?

Before running the code, JavaScript sets up memory for all declarations. Because of this, you can call a normal function before the line where it is written, and a `var` variable gives `undefined` instead of an error.

### Q: Why does calling a function expression early give a TypeError?

Because the variable exists, but its value is still `undefined` at that time. JavaScript finds the variable but cannot call `undefined`.
