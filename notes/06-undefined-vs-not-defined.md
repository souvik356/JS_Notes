# 6. undefined vs not defined

These two sound the same, but they are totally different.

- **undefined:** the variable exists, but no value has been given to it yet.
- **not defined:** the variable does not exist at all.

Think of a hostel. If room 12 is there but nobody is staying in it, the room is `undefined`. If the hostel has no room 12, it is "not defined".

```js
console.log(name1);
var name1 = "Priya";
console.log(name1);
console.log(name2);
```

```text
undefined
Priya
Uncaught ReferenceError: name2 is not defined
```

- The first line prints `undefined`, because `name1` has memory but no value yet.
- After the value is set, it prints `Priya`.
- `name2` was never created, so we get a `ReferenceError`.

## undefined is a real value

`undefined` is not the same as "empty". It is a special value in JavaScript, and it has its own type.

```js
var seat;

console.log(seat);
console.log(typeof seat);
console.log(seat === undefined);
```

```text
undefined
undefined
true
```

You will also get `undefined` in these cases:

```js
function add(a, b) {
  console.log(b);
}

console.log(add(5));

const student = { name: "Ravi" };
console.log(student.age);
```

```text
undefined
undefined
undefined
```

The first `undefined` is the missing argument `b`. The second is there because `add` does not return anything. The third is a property that is not present in the object.

## undefined vs null

- JavaScript gives `undefined` by itself, when a value is missing.
- You write `null` yourself, when you want to say "there is no value here".

So, do not set a variable to `undefined` by hand. If you want to clear it, use `null`.

## JavaScript is loosely typed

In JavaScript, a variable is not fixed to one type. You can store a number now and a string later.

```js
var box = 5;
console.log(typeof box);

box = "five";
console.log(typeof box);

box = true;
console.log(typeof box);
```

```text
number
string
boolean
```

This is called **dynamic typing**. JavaScript is also called **loosely typed** or **weakly typed**, because it can convert one type into another by itself. For example, `"5" * 2` gives `10`.

## Interview questions

### Q: What is the difference between undefined and not defined?

`undefined` means the variable is declared but has no value yet. Not defined means the variable was never declared, so using it gives a `ReferenceError`.

### Q: What is the difference between undefined and null?

`undefined` is the default value JavaScript gives when something is missing. `null` is a value the programmer sets on purpose to show that there is nothing.
