# 12. Closure Interview Questions

Try to guess each output before reading the answer. This is the best way to prepare.

### Q: What does calling a function twice, like outer()(), mean?

`outer()` returns a function, and the second `()` calls that returned function immediately.

```js
function outer() {
  const tea = "Masala chai";
  return function inner() {
    console.log(tea);
  };
}

outer()();
```

```text
Masala chai
```

### Q: Is it still a closure if the variable is written after the inner function?

Yes. The position does not matter. When `inner` runs, `tea` already has its value.

```js
function outer() {
  function inner() {
    console.log(tea);
  }
  let tea = "Ginger chai";
  return inner;
}

outer()();
```

```text
Ginger chai
```

It works the same way with `var`, `let` and `const`.

### Q: Can a closure use the parameters of the outer function?

Yes. Parameters are also local variables of the outer function.

```js
function outer(name) {
  const greeting = "Namaste";
  return function inner() {
    console.log(greeting + ", " + name);
  };
}

outer("Kabir")();
```

```text
Namaste, Kabir
```

### Q: Can a closure use variables from more than one outer function?

Yes. It can use the variables of all its parents.

```js
function state() {
  const stateName = "Kerala";
  return function city(cityName) {
    return function area(areaName) {
      console.log(areaName, cityName, stateName);
    };
  };
}

state()("Kochi")("Fort Kochi");
```

```text
Fort Kochi Kochi Kerala
```

### Q: If a global variable has the same name, which one is used?

The nearest one is used. JavaScript stops searching once it finds the name.

```js
let drink = "Coffee";

function outer() {
  let drink = "Lassi";
  return function inner() {
    console.log(drink);
  };
}

outer()();
```

```text
Lassi
```

If you remove the `drink` inside `outer`, it prints `Coffee`. If you remove both, you get a `ReferenceError`.

### Q: How do closures help in data hiding?

First, see the problem. Any code can change a global counter.

```js
let count = 0;

function increase() {
  count++;
}

increase();
count = 1000; // Anyone can do this
console.log(count);
```

```text
1000
```

Now, put the counter inside a function.

```js
function createCounter() {
  let count = 0;

  return function () {
    count++;
    console.log(count);
  };
}

const counter1 = createCounter();
counter1();
counter1();

const counter2 = createCounter();
counter2();
```

```text
1
2
1
```

- Outside code cannot touch `count` directly.
- `counter1` and `counter2` are separate. Each call to `createCounter` creates a new `count`.

### Q: How can we add a decrease option to the counter?

Use a constructor function, and give it two methods. Both methods share the same private `count`.

```js
function Counter() {
  let count = 0;

  this.increase = function () {
    count++;
    console.log(count);
  };

  this.decrease = function () {
    count--;
    console.log(count);
  };
}

const visitors = new Counter();
visitors.increase();
visitors.increase();
visitors.decrease();
```

```text
1
2
1
```

By habit, we start the name of a constructor function with a capital letter and call it with `new`.

### Q: What are the disadvantages of closures?

The variables used by a closure stay in memory as long as the closure can be used. If we keep too many closures without need, memory use goes up, and it may cause a memory leak.

### Q: What is a garbage collector?

It is a part of the JavaScript engine that frees the memory which is no longer needed. In languages like C, the programmer has to free the memory by hand. In JavaScript, it happens by itself.

```js
function outer() {
  const used = "I am needed";
  const notUsed = "Nobody needs me";

  return function inner() {
    console.log(used);
  };
}

const show = outer();
show();
```

```text
I am needed
```

Here, `used` has to stay in memory because `inner` needs it. No inner function uses `notUsed`, so modern engines like V8 can clean it. To let go of a closure, remove your links to it. For example, use `let show` and later write `show = null`.
