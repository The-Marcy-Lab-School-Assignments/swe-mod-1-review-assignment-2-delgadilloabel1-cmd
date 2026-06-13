# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):

- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Prompt 1

Read the following code:

```js
const playlist1 = { name: "My Favorites", songCount: 10 };
const playlist2 = playlist1;
playlist2.songCount = 15;
console.log(playlist1.songCount);
```

Part A: What will be logged to the console? Why?

Part B: How would you modify the code so that reassigning `playlist2.songCount` does NOT affect `playlist1`.songCount? Write the corrected code below your response (we've provided the broken code again for you to fix).

### Response 1

**Part A:** It will log `15` to the console because objects are passed by reference in JavaScript. When you assign `playlist2 = playlist1`, both variables point to the exact same location in memory, so mutating a property via `playlist2` changes the underlying object for both.

**Part B:** To fix this, you must shallow copy the object using the spread operator to assign a brand new memory reference to `playlist2`.

**Corrected Code:**

```js
const playlist1 = { name: "My Favorites", songCount: 10 };
const playlist2 = { ...playlist1 }; // spread operator copies properties to new reference
playlist2.songCount = 15;
console.log(playlist1.songCount); // safely logs 10
```

---

## Prompt 2

```js
const students = [
  { name: "Maya", grade: 92, passed: true },
  { name: "Jamal", grade: 78, passed: true },
  { name: "Destiny", grade: 88, passed: true },
  { name: "Marcus", grade: 95, passed: true },
];
```

For each task below, identify which array method (forEach, filter, map, find, or reduce) you would use.

1. You need to get an array containing only students who scored above 85.
2. You need to find the student named "Destiny" and update their grade to 90.
3. You need to calculate the average grade of all students.
4. You need to create an array of strings in the format: "Maya: 92"

### Response 2

1. You would use **`filter`** because you are selecting a subset of items from an array based on a true/false condition.
2. You would use **`find`** to locate the exact single student object matching the name condition, and then update their property.
3. You would use **`reduce`** because you want to combine all the array elements down into a single cumulative numeric value.
4. You would use **`map`** because you are transforming every item in the array into a new format while keeping the exact same array length.

---

## Prompt 3

We should expect that the code below prints the array `[ 'A', 'B', 'C', 'D' ]` but an error is thrown when the third line of code is executed.

Explain why this error occurs, how to fix it, and provide a suggestion for how to avoid this error in the future.

```js
const letters = ["a", "b", "c", "d"];
const capitalize = (str) => str.toUpperCase();

const upperCaseLetters = letters.map(capitalize());
// Uncaught TypeError: Cannot read properties of undefined (reading 'toUpperCase')

console.log(upperCaseLetters);
```

### Response 3

The error occurs because `capitalize()` is actively invoked immediately inside the `.map()` parameters, meaning it resolves to `undefined` before `.map()` can do anything with it. `.map()` expects a callback _function definition_, but it gets `undefined`, causing it to crash when trying to call an unresolvable function internally. To fix this, remove the parentheses and just pass the function reference, like `letters.map(capitalize)`, and avoid putting execution parentheses on your array method callbacks unless explicitly returning an inner function.

---

## Prompt 4

Given this code:

```js
const orders = [
  { id: 1, total: 45 },
  { id: 2, total: 23 },
  { id: 3, total: 67 },
];

const grandTotal = orders.reduce((sum, order) => {
  return sum + order.total;
}, 0);
```

- Part A: What will `grandTotal` equal after this code runs?
- Part B: Explain what the `0` at the end of the reduce method does. Why is it important?
- Part C: Walk through what happens in the FIRST iteration of reduce:
  - What is the value of sum?
  - What is the value of order?
  - What gets returned?

### Response 4

**Part A:** `grandTotal` will equal `135` after this code runs completely.  
**Part B:** The `0` sets the explicit starting value for the accumulator (`sum`) variable on the very first loop iteration. It is critical because if omitted, `reduce` defaults to using the entire first object as the accumulator, which would break your math by adding an object structure directly to a primitive number.  
**Part C:** In the first iteration, `sum` starts at `0`, `order` equals the first object `{ id: 1, total: 45 }`, and the calculation returns the running total of `45`.
