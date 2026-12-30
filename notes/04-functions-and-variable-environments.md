# 4. Functions and Variable Environments

Every function call gets its own execution context, with its own memory. So, two functions can use the same variable name without disturbing each other.

```js
var snack = "samosa";
school();
office();
console.log(snack);

function school() {
  var snack = "idli";
  console.log(snack);
}

function office() {
  var snack = "poha";
  console.log(snack);
}
```

```text
idli
poha
samosa
```

There are three different variables here, and all are named `snack`. One is global, one belongs to `school` and one belongs to `office`.

## What happens step by step

1. The global execution context is created. In the memory phase, `snack` is `undefined`, and `school` and `office` hold their full code.
2. The code starts running, and the global `snack` becomes `"samosa"`.
3. `school()` is called. A new context is created with its own `snack`. It becomes `"idli"`, and `idli` is printed.
4. `school` finishes and its context is removed from the call stack.
5. `office()` is called. It also gets a new context with its own `snack`. It becomes `"poha"`, and `poha` is printed.
6. `office` finishes and its context is removed.
7. The last line prints the global `snack`. Nobody changed it, so we get `samosa`.

![Global context with separate contexts for school and office](../assets/separate-contexts.svg)

| Step | Call stack (top is on the right) |
| --- | --- |
| Program starts | Global |
| Inside `school()` | Global, school |
| `school()` is finished | Global |
| Inside `office()` | Global, office |
| `office()` is finished | Global |

## What if we forget var?

If you do not use `var`, `let` or `const` inside the function, no new variable is created. The function then changes the outer variable.

```js
var score = 50;

function update() {
  score = 90;
}

update();
console.log(score);
```

```text
90
```

This is a common reason for bugs. Always declare your variables properly.

## Interview questions

### Q: Can two functions have variables with the same name?

Yes. Each function call has its own memory, so the variables are completely separate.

### Q: What is a variable environment?

It is the memory part of an execution context. The variables and functions declared inside that function are stored there.
