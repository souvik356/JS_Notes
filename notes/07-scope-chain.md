# 7. Scope, Scope Chain and Lexical Environment

**Scope** means the area of your code where a variable can be used.

## Which variables can a function use?

A function can use its own variables, and also the variables outside it.

```js
var school = "City School";

function classroom() {
  console.log(school);
}

classroom();
```

```text
City School
```

This also works when functions are nested deep inside.

```js
var school = "City School";

function classroom() {
  function bench() {
    console.log(school);
  }
  bench();
}

classroom();
```

```text
City School
```

If the same name is present inside, the nearest one is used.

```js
var school = "City School";

function classroom() {
  var school = "Village School";
  console.log(school);
}

classroom();
```

```text
Village School
```

But the outside code cannot use the variables inside a function.

```js
function home() {
  var pen = "blue";
  room();
  function room() {
    console.log(pen);
  }
}

home();
console.log(pen);
```

```text
blue
Uncaught ReferenceError: pen is not defined
```

> Inner code can look outside. Outer code cannot look inside.

## What is a lexical environment?

"Lexical" here means **where the code is written**. In the last example, `room` is written inside `home`, and `home` is written in the global space.

Every execution context gets a **lexical environment**. It has two things:

1. Its own local memory.
2. A link to the lexical environment of its parent.

The global environment has no parent, so its link is `null`.

![JavaScript looks in room first, then in home, and then in the global scope](../assets/scope-chain.svg)

## What is the scope chain?

When `room` needs `pen`, JavaScript searches like this:

1. Look in the memory of `room`. Not found.
2. Follow the link to the parent `home`. Found, the value is `"blue"`.

If it is not found in `home`, JavaScript goes to the global memory. If it is not there also, we get `ReferenceError: pen is not defined`.

This chain of links is called the **scope chain**.

It is like asking for a pen at home. You check your own bag, then ask your parents, then your grandparents. If nobody has it, you give up.

You can see this in the browser also. In Chrome DevTools, stop the code at a breakpoint and check the **Scope** section. It shows Local, Closure and Global.

![The Scope section while room is running: Local, Closure (home) and Global](../assets/scope-panel.svg)

## The place of writing matters, not the place of calling

This is a favourite trick question.

```js
var message = "global";

function show() {
  console.log(message);
}

function test() {
  var message = "local";
  show();
}

test();
```

```text
global
```

`show` is called inside `test`, but it is **written** in the global space. So, its parent is the global space, and it prints `global`.

## Interview questions

### Q: What is a lexical environment?

It is the local memory of an execution context, along with a link to the lexical environment of its parent.

### Q: What is the scope chain?

It is the path JavaScript follows to find a variable. It starts from the local memory, and then goes to each parent, up to the global level.
