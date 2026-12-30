# 22. Creating Promises, Chaining and Error Handling

In the last lecture, we used promises. Now we will create our own.

## How to create a promise

Use `new Promise()` and give it a function. JavaScript passes two functions to it:

- `resolve(value)`: call this when the work is successful.
- `reject(error)`: call this when the work fails.

```js
function createOrder(cart) {
  return new Promise(function (resolve, reject) {
    if (cart.length === 0) {
      reject(new Error("Cart is empty"));
      return;
    }

    // Suppose the server takes 1 second to create the order
    setTimeout(function () {
      resolve("ORD-101");
    }, 1000);
  });
}

createOrder(["shoes", "kurta"]).then(function (orderId) {
  console.log("Order ID: " + orderId);
});

console.log("Please wait");
```

```text
Please wait
Order ID: ORD-101
```

The person who writes `createOrder` is the **producer** of the promise. The person who uses `.then` is the **consumer**.

Note the `return` after `reject`. `reject` does not stop the function by itself. If you do not write `return`, the lines below it will still run.

## Handling errors with catch

If the promise is rejected, `.then` is skipped and `.catch` runs.

```js
function createOrder(cart) {
  return new Promise(function (resolve, reject) {
    if (cart.length === 0) {
      reject(new Error("Cart is empty"));
      return;
    }
    resolve("ORD-101");
  });
}

createOrder([])
  .then(function (orderId) {
    console.log("Order ID: " + orderId);
  })
  .catch(function (error) {
    console.log("Sorry! " + error.message);
  });
```

```text
Sorry! Cart is empty
```

Always handle the errors. If you do not, the user will not know what went wrong, and you will see an "Uncaught (in promise)" error in the console.

## Chaining many steps

Each `.then` can return a value or another promise. If it returns a promise, the next `.then` waits for it.

```js
function createOrder() {
  return Promise.resolve("ORD-101");
}

function pay(orderId) {
  return Promise.resolve("Payment done for " + orderId);
}

createOrder()
  .then(function (orderId) {
    console.log(orderId);
    return pay(orderId);
  })
  .then(function (message) {
    console.log(message);
  })
  .catch(function (error) {
    console.log(error.message);
  });
```

```text
ORD-101
Payment done for ORD-101
```

`Promise.resolve(value)` is a quick way to make a promise which is already successful.

One `.catch` at the end is enough for all the steps above it. If any step fails, the remaining `.then` steps are skipped, and the control goes to `.catch`.

## The position of catch matters

A `.catch` handles the errors only from the steps **above** it. After it handles the error, the chain continues in the normal way.

```js
Promise.reject(new Error("Coupon is not valid"))
  .catch(function (error) {
    console.log("Skipping: " + error.message);
    return "No coupon";
  })
  .then(function (result) {
    console.log("Continue with: " + result);
  });
```

```text
Skipping: Coupon is not valid
Continue with: No coupon
```

This is useful when one step is optional, and you want to go ahead even if it fails.

You can also use more than one `.catch` in the same chain, for different steps.

## Cleaning up with finally

`.finally` runs in both cases, success or failure. It is a good place to hide a loading spinner.

```js
Promise.resolve("Data loaded")
  .then((message) => console.log(message))
  .catch((error) => console.log(error.message))
  .finally(() => console.log("Hide the loader"));
```

```text
Data loaded
Hide the loader
```

## Interview questions

### Q: What are resolve and reject?

They are two functions that JavaScript gives us when we create a promise. We call `resolve` with the result on success, and `reject` with an error on failure.

### Q: What happens if a promise in the middle of a chain is rejected?

The remaining `.then` steps are skipped until the next `.catch`. After that `.catch`, the chain continues normally, unless it throws an error again.

### Q: Can a promise be resolved two times?

No. Only the first call to `resolve` or `reject` counts. The later calls are ignored.
