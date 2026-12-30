# 25. The this Keyword

`this` confuses many students, but there is one simple idea behind it.

> For a normal function, the value of `this` depends on **how the function is called**, not on where it is written.

It is like the word "I". Its meaning depends on who is speaking.

## this in the global space

In a browser script, `this` at the global level is the `window` object.

```js
console.log(this === window);
```

```text
true
```

## this inside a normal function

Here, the answer depends on **strict mode**. Strict mode is a stricter set of rules, which you turn on by writing `"use strict"` at the top.

```js
function normal() {
  console.log(this === window);
}

function strict() {
  "use strict";
  console.log(this);
}

normal();
strict();
```

```text
true
undefined
```

When you call a function simply like `normal()`, there is no object before it. So, `this` should be `undefined`. In strict mode, it stays `undefined`.

In non-strict mode, JavaScript replaces `undefined` or `null` with the global object. This is called **this substitution**.

JavaScript modules and classes are always in strict mode.

## this inside an object method

A function inside an object is called a **method**. When you call it with a dot, `this` is the object **before the dot**.

```js
const student = {
  name: "Asha",
  printName: function () {
    console.log(this.name);
  },
};

student.printName();
```

```text
Asha
```

But be careful. If you take the method out and call it alone, the object is lost.

```js
"use strict";

const student = {
  name: "Asha",
  printName: function () {
    console.log(this.name);
  },
};

const print = student.printName;
print();
```

```text
Uncaught TypeError: Cannot read properties of undefined (reading 'name')
```

There is nothing before the dot now, so `this` is `undefined` in strict mode.

## call, apply and bind

With these three methods, we can decide the value of `this` ourselves. So, one object can borrow a method from another object.

```js
function introduce(city, job) {
  console.log(this.name + " from " + city + " is a " + job);
}

const asha = { name: "Asha" };
const ravi = { name: "Ravi" };

introduce.call(asha, "Pune", "teacher");
introduce.apply(ravi, ["Delhi", "doctor"]);

const introduceAsha = introduce.bind(asha, "Pune", "teacher");
introduceAsha();
```

```text
Asha from Pune is a teacher
Ravi from Delhi is a doctor
Asha from Pune is a teacher
```

| Method | Runs the function immediately? | How to pass the arguments |
| --- | --- | --- |
| `call` | Yes | One by one |
| `apply` | Yes | In an array |
| `bind` | No, it returns a new function | One by one |

A trick to remember: **a**pply takes an **a**rray, and **c**all takes **c**ommas.

## this inside an arrow function

An arrow function does **not** have its own `this`. It uses the `this` of the place where it is written.

```js
const student = {
  name: "Asha",
  printName: () => {
    console.log(this === window);
  },
};

student.printName();
```

```text
true
```

The curly brackets of an object do not create a new `this`. So, the arrow function takes `this` from the global space. That is why you should not use an arrow function as an object method.

But an arrow function is very useful **inside** a method:

```js
const student = {
  name: "Asha",
  printLater: function () {
    setTimeout(() => {
      console.log(this.name);
    }, 1000);
  },
};

student.printLater();
```

```text
Asha
```

The arrow function is written inside `printLater`, so it uses the `this` of `printLater`, which is `student`.

## this in the DOM

In an HTML event attribute, `this` is the element itself.

```html
<button onclick="alert(this.tagName)">Click me</button>
<!-- Shows BUTTON -->
```

It is the same in `addEventListener`, if you use a normal function. With an arrow function, `this` will not be the element.

## Quick summary

| How it is used | Value of `this` |
| --- | --- |
| Global level in a browser script | `window` |
| `fn()` in non-strict mode | `window` |
| `fn()` in strict mode | `undefined` |
| `obj.fn()` | `obj` |
| `fn.call(obj)`, `fn.apply(obj)` or a function made with `bind(obj)` | `obj` |
| `new Fn()` | The new object |
| Arrow function | Same as the code around it |
| DOM event attribute | The HTML element |

## Interview questions

### Q: What is this in JavaScript?

`this` is a keyword that refers to an object. In a normal function, the way you call the function decides its value. In an arrow function, it comes from the surrounding code.

### Q: What is the difference between call, apply and bind?

All three set the value of `this`. `call` and `apply` run the function immediately. `call` takes the arguments one by one, and `apply` takes them in an array. `bind` does not run the function. It returns a new function to use later.

### Q: Why should we not use an arrow function as an object method?

An arrow function does not have its own `this`. So, `this` will not be the object, and `this.name` will not give the property of that object.
