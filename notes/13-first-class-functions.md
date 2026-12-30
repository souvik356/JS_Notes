# 13. First-Class Functions

Functions are the heart of JavaScript. Interviewers love to ask the small differences between the types of functions. Let us clear them one by one.

### Q: What is a function statement?

It is the normal way of writing a function, with the `function` keyword and a name. It is also called a **function declaration**.

```js
function greet() {
  console.log("Good morning");
}

greet();
```

```text
Good morning
```

### Q: What is a function expression?

When you use a function as a value, for example by storing it in a variable, it is a function expression.

```js
const greet = function () {
  console.log("Good evening");
};

greet();
```

```text
Good evening
```

### Q: What is the difference between a function statement and a function expression?

The main difference is **hoisting**. You can call a function statement before its line. You cannot do that with a function expression.

```js
first();
second();

function first() {
  console.log("First is working");
}

var second = function () {
  console.log("Second is working");
};
```

```text
First is working
Uncaught TypeError: second is not a function
```

In the memory phase, `first` gets the full function, but `second` gets only `undefined`.

### Q: What is an anonymous function?

A function without a name is an anonymous function. You can use it only where a value is expected, like in a variable or as an argument. If you write it as a statement, you get an error.

```js
function () {
  console.log("I have no name");
}
```

```text
Uncaught SyntaxError: Function statements require a function name
```

### Q: What is a named function expression?

It is a function expression in which the function also has its own name.

```js
const start = function engine() {
  console.log("Started");
};

start();
engine();
```

```text
Started
Uncaught ReferenceError: engine is not defined
```

The name `engine` can be used only **inside** that function. Outside, you have to use `start`. The name is useful for reading error messages, and also when the function calls itself.

### Q: What is an arrow function?

It is a shorter way to write a function expression. If there is only one expression, you can skip `{ }` and `return`.

```js
const add = (a, b) => a + b;
console.log(add(2, 3));
```

```text
5
```

Arrow functions do not have their own `this`. We will see this in lecture 25.

### Q: What is the difference between parameters and arguments?

- **Parameters** are the names you write while making the function.
- **Arguments** are the real values you pass while calling it.

```js
function multiply(a, b) {
  // a and b are parameters
  return a * b;
}

console.log(multiply(4, 5)); // 4 and 5 are arguments
```

```text
20
```

### Q: What are first-class functions?

In JavaScript, a function is treated like any other value, such as a number or a string. So, you can:

1. Store it in a variable.
2. Pass it to another function.
3. Return it from another function.

This ability is called **first-class functions**. People also say "functions are first-class citizens".

```js
function run(task) {
  task();
}

function createTask(name) {
  return function () {
    console.log(name + " is done");
  };
}

const homework = createTask("Homework");
run(homework);
```

```text
Homework is done
```

Here, `createTask` returns a function, and `run` takes a function. Many other languages also have this feature, for example Python.
