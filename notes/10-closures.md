# 10. Closures

A **closure** is a function along with the outer variables it can use.

In simple words, a function remembers the variables around it, even after the outer function has finished.

```js
function outer() {
  var name = "Meera";

  function inner() {
    console.log("Hello " + name);
  }

  return inner;
}

const greet = outer();
greet();
```

```text
Hello Meera
```

Let us understand why this is special.

1. `outer()` runs and returns the function `inner`.
2. `outer` is now finished and it is out of the call stack. So, `name` should be gone, right?
3. But when we call `greet()`, it still prints `Meera`.

This works because `inner` did not go out alone. It carried a link to the variables of `outer`.

Think of a student who goes to college with a tiffin box from home. The student has left home, but the food from home is still there.

## A closure can remember many levels

```js
function grandmother() {
  var family = "Sen";
  function mother() {
    var dish = "kheer";
    function child() {
      console.log(dish, family);
    }
    child();
  }
  mother();
}

grandmother();
```

```text
kheer Sen
```

Here, `child` uses `dish` from `mother`, and `family` from `grandmother`. In Chrome DevTools, you can see both of them in the Scope section as `Closure (mother)` and `Closure (grandmother)`.

![The Scope section showing Closure (mother) and Closure (grandmother)](../assets/closure-scopes.svg)

## It remembers the variable, not a copy

This point is very important. A closure keeps a link to the variable itself. If the value changes, the closure sees the new value.

```js
function outer() {
  let count = 1;

  function show() {
    console.log(count);
  }

  count = 50;
  return show;
}

outer()();
```

```text
50
```

`outer()()` means: call `outer`, and then immediately call the function it returned.

## Where are closures used?

**1. Keeping data private.** Nobody outside can touch `balance` directly.

```js
function createWallet() {
  let balance = 0;

  return {
    add(amount) {
      balance += amount;
    },
    show() {
      console.log("Balance: " + balance);
    },
  };
}

const wallet = createWallet();
wallet.add(500);
wallet.add(200);
wallet.show();
console.log(wallet.balance);
```

```text
Balance: 700
undefined
```

This style is also used in the **module pattern**, where related functions and private data are kept together.

**2. Currying.** We give the arguments one by one, instead of all together.

```js
function addTax(percent) {
  return function (price) {
    return price + (price * percent) / 100;
  };
}

const addFivePercent = addTax(5);
console.log(addFivePercent(100));
console.log(addFivePercent(200));
```

```text
105
210
```

**3. Memoization.** We save old answers, so that we need not calculate them again.

```js
function createSquare() {
  const saved = {};

  return function (n) {
    if (n in saved) {
      return "From memory: " + saved[n];
    }
    saved[n] = n * n;
    return "Calculated: " + saved[n];
  };
}

const square = createSquare();
console.log(square(9));
console.log(square(9));
```

```text
Calculated: 81
From memory: 81
```

**4. Timers and event listeners.** We will see these in lectures 11 and 14.

## Disadvantages of closures

- The remembered variables stay in memory as long as the function is in use.
- If you create many closures and never remove them, your page may use too much memory. This is called a **memory leak**.

## Interview questions

### Q: What is a closure in JavaScript?

A closure is a function bundled with its lexical environment. Because of it, the function can use the variables of its outer function even after the outer function has finished.

### Q: Where do we use closures in real projects?

For private data, the module pattern, currying, memoization, timers and event listeners.
