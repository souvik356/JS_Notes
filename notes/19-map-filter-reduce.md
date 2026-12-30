# 19. map, filter and reduce

These three array methods are used every day in real projects. All three are higher-order functions, because they take a function as an argument.

| Method | Use it when you want to | You get |
| --- | --- | --- |
| `map` | Change every item | A new array of the same length |
| `filter` | Keep only some items | A new array, same length or shorter |
| `reduce` | Make one result from all the items | A single value |

They do not change the original array by themselves.

## map

`map` runs your function on each item and puts the results in a new array.

```js
const prices = [5, 1, 3, 2, 6];

const doubled = prices.map(function (price) {
  return price * 2;
});

console.log(doubled);
console.log(prices);
```

```text
[10, 2, 6, 4, 12]
[5, 1, 3, 2, 6]
```

You can write the same thing in a shorter way with an arrow function. Here, we convert each number to binary.

```js
const numbers = [5, 1, 3, 2, 6];
const binary = numbers.map((n) => n.toString(2));

console.log(binary);
```

```text
['101', '1', '11', '10', '110']
```

## filter

`filter` keeps an item only if your function returns a true value.

```js
const numbers = [5, 1, 3, 2, 6];

const odd = numbers.filter((n) => n % 2 === 1);
const big = numbers.filter((n) => n > 4);

console.log(odd);
console.log(big);
```

```text
[5, 1, 3]
[5, 6]
```

## reduce

`reduce` goes through all the items and makes one final value. First, let us find the sum with a normal loop.

```js
const numbers = [5, 1, 3, 2, 6];
let sum = 0;

for (let i = 0; i < numbers.length; i++) {
  sum = sum + numbers[i];
}

console.log(sum);
```

```text
17
```

Now the same thing with `reduce`:

```js
const numbers = [5, 1, 3, 2, 6];

const sum = numbers.reduce(function (total, current) {
  return total + current;
}, 0);

console.log(sum);
```

```text
17
```

- `total` is the **accumulator**. It holds the result up to now, like `sum` in the loop.
- `current` is the present item, like `numbers[i]` in the loop.
- `0` at the end is the starting value of `total`.

| Round | total | current | Returned value |
| --- | --- | --- | --- |
| 1 | 0 | 5 | 5 |
| 2 | 5 | 1 | 6 |
| 3 | 6 | 3 | 9 |
| 4 | 9 | 2 | 11 |
| 5 | 11 | 6 | 17 |

You can find the biggest number also:

```js
const numbers = [5, 1, 3, 2, 6];

const biggest = numbers.reduce(
  (max, current) => (current > max ? current : max),
  numbers[0],
);

console.log(biggest);
```

```text
6
```

We start with the first number, not `0`. If all the numbers are negative, starting with `0` will give a wrong answer.

## Working with objects

In real projects, you will mostly have a list of objects.

**Get the full names**

```js
const users = [
  { firstName: "Asha", lastName: "Nair", age: 26 },
  { firstName: "Ravi", lastName: "Kumar", age: 34 },
  { firstName: "Priya", lastName: "Das", age: 26 },
];

const names = users.map((user) => user.firstName + " " + user.lastName);
console.log(names);
```

```text
['Asha Nair', 'Ravi Kumar', 'Priya Das']
```

**Count how many people have the same age**

We want one object as the result, so `reduce` is the right choice.

```js
const users = [
  { firstName: "Asha", age: 26 },
  { firstName: "Ravi", age: 34 },
  { firstName: "Priya", age: 26 },
];

const report = users.reduce((result, user) => {
  if (result[user.age]) {
    result[user.age]++;
  } else {
    result[user.age] = 1;
  }
  return result;
}, {});

console.log(report);
```

```text
{ '26': 2, '34': 1 }
```

Do not forget `return result`. If you forget it, `result` becomes `undefined` in the next round and you get an error.

## Chaining

`map` and `filter` return a new array, so you can join them one after another. Let us get the first names of the people below 30.

```js
const users = [
  { firstName: "Asha", age: 26 },
  { firstName: "Ravi", age: 34 },
  { firstName: "Priya", age: 26 },
];

const young = users
  .filter((user) => user.age < 30)
  .map((user) => user.firstName);

console.log(young);
```

```text
['Asha', 'Priya']
```

**Homework:** do the same using only `reduce`. Try it first, and then check this answer.

```js
const users = [
  { firstName: "Asha", age: 26 },
  { firstName: "Ravi", age: 34 },
  { firstName: "Priya", age: 26 },
];

const young = users.reduce((result, user) => {
  if (user.age < 30) {
    result.push(user.firstName);
  }
  return result;
}, []);

console.log(young);
```

```text
['Asha', 'Priya']
```

## Interview questions

### Q: What is the difference between map and filter?

`map` changes each item and always returns the same number of items. `filter` does not change the items. It only decides which ones to keep.

### Q: When should we use reduce?

When we need one final result from the whole array, like a total, the biggest value or a grouped object.

### Q: What is the difference between map and forEach?

`map` returns a new array with the results. `forEach` only runs the function for each item, and returns `undefined`.
