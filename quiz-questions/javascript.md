## js interview questions

1. How Do You handle errors in async operations ?

- Wrap await calls in `try...catch`
- End promise chains with `.catch()`
- Remeber that `fetch` doesn't reject on an HTTP error
- a (404 or 500) still a response and error only appears if you check for `res.ok()`
- A network failure is what makes `fetch` reject

```js
async function getUser(id) {
  const res = await fetch(`api/users/${id}`);
  if (!res.ok) {
    throw new Error(`Request Failed: ${res.status}`);
  }
  return res.json();
}

try {
  const user = await getUser(42);
} catch (err) {
  console.log(err.message);
}
```

Follow ups:

```js
async function save() {
  try {
    saveDraft(); // returns a promise that rejects
  } catch (err) {
    console.log("caught"); // never runs
  }
}
```

- Omitting `await` won't wait for the promise, so the rejection never reaches the `try` block.
- Nothing catches it and you get unhandled rejection.
- A `try...catch` only catches a promise's error if you await the promise inside it
