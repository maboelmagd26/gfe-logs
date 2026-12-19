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

2. Explain the concept of lazy loading and how it can improve performance

Lazy loading means loading somethings only when it is needed so the first screen arrives sooner and users don't download what they may never see.

use cases:

- images below the fold:

```html
<img alt="our team" src="team.jpg" width="800" height="600" loading="lazy" />
```

- Code the user may never run with a dynamic `import()`:

```js
editButton.addEventListener("click", () => {
  const { openEditor } = await import("./editor.js");
  openEditor();
});
```

- Also, anything else that should wait untill it scrolls into view with `IntersectionObserver`, which tells you when an element enters the screen. Infinite scroll also uses it.

### notes

- Give lazy load images a width and a height so the page doesn't jump when they load
- don't lazy load the images at the top of the page, because that delays what users see first.

3. What are the different types of errors in JavaScript?
   Javascipt has built-in error types. Each one tells you something different went wrong.

- `TypeError`: a value isn't what the code needs. ex: Reading `null.length` throws `cannot read properties of null`
- `ReferenceError`: a name doen't exist yet, or you read a `let` in its `TDZ`
- `RangeError`: a number is out of expected range, ex: `new Array(-1)`
- `SyntaxError`: code or data can't be parsed, ex: `JSON.parse('{bad json}')`

At work you will also write your own, so you can catch one kind of failure:
ِAuthentication, validation, etc.

```js
class ValidationError extends Error{
  constructor(message){
    super(message){
      this.name = "Validation Error";
    }
  }
}

try{
  throw new ValidationError("Email is required")
} catch(err){
  if(err instanceof ValidationError){
    showMessge(err.message);
  } else {
    throw err;
  }
}

```

- The `else {throw err; }` An error you can't handle keeps travelling up the call stack untill something can, which is how errors propagate in js.

4. What are the different ways to make an API call in JavaScript?

- Today it's `fetch` with `async/await`.
- Before, it was `XMLHttpRequest` still works and you will see it in legacy code.
- Libraries such as `axios` wrap requests with extras like `interceptors`, and data libraries such as `Tanstack Query` add `caching` and `retries` on top.
- Mid-level answers checks for `res.ok`, handle `loading` and `error` in the UI, you cancel a request the user no longer need with `AbortController` ex: when the users type a new search.

5. How do you get the query string values of the current page in JavaScript ?

- Use `URLSearchParams` on `window.location.search`.
- Every value comes back as a string so "true" and "10" need converting.
- A key can be repeated, which is what `getAll` is for.

```js
// URL: /jobs?role=frontend&remote=true&tag=react&tag=ts
const query = window.location.search;
const params = new URLSearchParams(query);
params.get("role"); // "frontend"
params.get("remote"); // "true" as string
params.get("salary"); // null
params.getAll("tag"); // ['react', 'ts']
```
