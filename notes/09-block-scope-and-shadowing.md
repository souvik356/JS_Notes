# 9. Block Scope and Shadowing

## What is a block?

A **block** is the code inside a pair of curly brackets `{ }`. We use a block to put many lines together, where JavaScript expects only one statement. For example, after `if`:

```js
const marks = 80;

if (marks > 40) {
  console.log("You passed");
  console.log("Congratulations!");
}
```

```text
You passed
Congratulations!
```

A block is also called a **compound statement**.

## What is block scope?

Variables made with `let` and `const` stay inside their block. Variables made with `var` do not care about the block.

```js
if (true) {
  var guest = "Neha";
  let room = 204;
  const floor = 2;
}

console.log(guest);
console.log(room);
```

```text
Neha
Uncaught ReferenceError: room is not defined
```

- `guest` is made with `var`, so it goes to the global space here and can be used outside.
- `room` and `floor` get separate memory only for this block. When the block ends, they cannot be used.

So, `let` and `const` are called **block scoped**, while `var` is **function scoped**.

## What is shadowing?

When an inner variable has the same name as an outer variable, the inner one hides the outer one. This is called **shadowing**.

```js
let price = 100;

{
  var shop = "Book Stall";
  let price = 20;
  const quantity = 3;
  console.log(shop);
  console.log(price * quantity);
}

console.log(price);
```

```text
Book Stall
60
100
```

There are two different variables named `price`. Inside the block we get `20`, so the total is `60`. Outside the block, the first `price` is still `100`.

![price is kept separately in the Block scope and the Script scope](../assets/block-scope.svg)

## var behaves differently

```js
var a = 100;

{
  var a = 10;
  console.log(a);
}

console.log(a);
```

```text
10
10
```

Here, `var` does not create a new variable for the block. Both lines use the same `a`, so the outer value also changes to `10`. This is one more reason to avoid `var`.

## Shadowing in functions

A function always makes a new scope. So, here even `var` creates a separate variable.

```js
var c = 100;

function test() {
  var c = 30;
  console.log(c);
}

test();
console.log(c);
```

```text
30
100
```

## Illegal shadowing

You cannot shadow a `let` with a `var` inside a normal block.

```js
let a = 20;

{
  var a = 30;
}
```

```text
Uncaught SyntaxError: Identifier 'a' has already been declared
```

The `var` tries to come out of the block, but the name `a` is already taken by `let` in that scope. So, JavaScript stops it.

| Outer | Inner (in a block) | Allowed? |
| --- | --- | --- |
| `let` | `let` or `const` | Yes |
| `var` | `let` or `const` | Yes |
| `let` or `const` | `var` | No |

If the `var` is inside a function, there is no problem, because it cannot come out of the function.

```js
let a = 20;

function test() {
  var a = 30;
  console.log(a);
}

test();
```

```text
30
```

These rules are the same for arrow functions also.

## Interview questions

### Q: What is the difference between block scope and function scope?

A block scoped variable (`let`, `const`) can be used only inside its `{ }`. A function scoped variable (`var`) can be used anywhere in the function where it is declared.

### Q: What is shadowing?

When a variable in an inner scope has the same name as one in an outer scope, the inner one is used. The outer one is hidden there, but its value does not change.

### Q: What is illegal shadowing?

When you try to shadow a `let` or `const` variable with a `var` in an inner block. It gives a `SyntaxError`.
