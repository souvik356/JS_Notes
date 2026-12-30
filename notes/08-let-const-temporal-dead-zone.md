# 8. let, const and the Temporal Dead Zone

Many students think `let` and `const` are not hoisted. **They are hoisted**, but in a different way from `var`.

```js
console.log(b);
console.log(a);

var b = 15;
let a = 10;
```

```text
undefined
Uncaught ReferenceError: Cannot access 'a' before initialization
```

See the error message carefully. It does not say "a is not defined". It says we **cannot access it before initialization**. So, JavaScript already knows about `a`, but it is not letting us use it yet.

- `var b` gets memory with the value `undefined`.
- `let a` also gets memory, but no value is put in it. It stays locked until its line runs.

## What is the temporal dead zone?

The time from the start of the block until the `let` or `const` line runs is called the **temporal dead zone** (TDZ). If you use the variable during this time, you get a `ReferenceError`.

```js
{
  // The TDZ of price starts here
  const tax = 5;
  // price is still in the TDZ
  let price = 100; // The TDZ of price ends here
  console.log(price + tax);
}
```

```text
105
```

It is like a shop that is built but not opened yet. You can see the shop, but you cannot buy anything until it opens.

The TDZ is useful. It catches a mistake early, instead of silently giving you `undefined`.

## let and const are not on window

```js
let a = 10;
var b = 15;

console.log(window.a);
console.log(window.b);
```

```text
undefined
15
```

A global `let` or `const` is kept in a separate space. In Chrome DevTools, you will see it under **Script**, not under **Global**.

## var, let and const compared

| | `var` | `let` | `const` |
| --- | --- | --- | --- |
| Declare the same name again in the same scope | Allowed | Not allowed | Not allowed |
| Change the value later | Allowed | Allowed | Not allowed |
| Must give a value while declaring | No | No | Yes |
| Scope | Function | Block | Block |
| Before its line runs | `undefined` | `ReferenceError` | `ReferenceError` |

## The errors you will see

**1. Declaring the same name twice.** This is a `SyntaxError`, so not even the first line runs.

```js
console.log("This will not print");
let roll = 1;
let roll = 2;
```

```text
Uncaught SyntaxError: Identifier 'roll' has already been declared
```

**2. A const without a value.**

```js
const pi;
```

```text
Uncaught SyntaxError: Missing initializer in const declaration
```

**3. Changing a const.**

```js
const pi = 3.14;
pi = 3;
```

```text
Uncaught TypeError: Assignment to constant variable.
```

| Error | Simple meaning |
| --- | --- |
| `SyntaxError` | The code is written wrongly, so it cannot start |
| `ReferenceError` | The variable is not there, or it is still in the TDZ |
| `TypeError` | The value is there, but you are using it in a wrong way |

## const does not freeze an object

With `const`, you cannot put a new value in the variable. But you can still change what is inside an object or an array.

```js
const student = { name: "Asha", marks: 70 };
student.marks = 85;

console.log(student.marks);
```

```text
85
```

If you want to stop changes to the object's own properties, use `Object.freeze(student)`.

## Good habits

- Use `const` by default.
- Use `let` only when the value has to change.
- Avoid `var` in new code.
- Declare variables at the top of the block, so that the TDZ is short.

## Interview questions

### Q: Are let and const hoisted?

Yes. JavaScript knows about them from the start of the block, but they have no value until their line runs. Using them before that gives a `ReferenceError`.

### Q: What is the temporal dead zone?

It is the time between the start of the block and the line where the `let` or `const` variable gets its value. The variable cannot be used during this time.

### Q: Can we change an object declared with const?

Yes, we can change its properties. We only cannot assign a new object to the same variable.
