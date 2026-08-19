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

**Part A:** It will log `15` to the console because `playlist1` and `playlist2` reference the same object in memory. When `playlist2` is assigned to `playlist1`, no new object is created. Both variables point to the same object, so changing `playlist2.songCount` also changes `playlist1.songCount`.

**Part B:** To prevent changes to `playlist2` from affecting `playlist1`, we can create a shallow copy of the object using the spread operator. This creates a new object with the same properties but a different reference in memory.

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

1. You would use **`filter`** because it creates a new array containing only the students who meet a specific condition. In this case, the condition is having a grade above 85\.
2. You would use **`find`** because it searches the array and returns the first student object that matches a specific condition. Here, we would use it to find the student whose name is `"Destiny"` and then update their grade.
3. You would use **`reduce`** because it combines all of the grades into a single value. We can use it to calculate the total of all grades and then divide that total by the number of students to find the average.
4. You would use **`map`** because it transforms every student object into a new string while maintaining the same number of elements in the array. For example, each student could be transformed into a string such as `"Maya: 92"`.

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

The error occurs because `capitalize()` is being called immediately when it is passed to `.map()`. The parentheses `()` tell JavaScript to execute the function instead of passing the function itself as a callback.

When `capitalize()` is called without an argument, the `str` parameter is `undefined`. The function then attempts to run `undefined.toUpperCase()`, which causes the error because `undefined` does not have a `toUpperCase()` method.

The `.map()` method expects a callback function that it can call for each element in the array. Therefore, we should pass the function reference without calling it.

**Corrected Code:**

```js
const letters \= \["a", "b", "c", "d"\];
const capitalize \= (str) \=\> str.toUpperCase();

const upperCaseLetters \= letters.map(capitalize);
console.log(upperCaseLetters);
```

This will output:

```js
\["A", "B", "C", "D"\]
```

To avoid this error in the future, remember the difference between passing a function and calling a function. `letters.map(capitalize)` passes the function to `map`, while `letters.map(capitalize())` immediately executes the function before `map` can use it as a callback.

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

**Part A:** `grandTotal` will equal **135** after the `reduce` method finishes.

The calculation is:

```js
45 \+ 23 \+ 67 \= 135
```

**Part B:** The `0` at the end of the `reduce` method is the **initial value of the accumulator**, which is represented by `sum`.

Because the initial value is `0`, the first iteration starts with `sum` equal to `0`. This allows the reducer to add each order's `total` to the running total.

Without the `0`, `reduce` would use the first element of the array as the initial accumulator. In this case, that would be the first order object instead of a number, which would not work correctly with the calculation.
**Part C:** During the **first iteration**:

```js
`sum` is `0` because that is the initial value provided to `reduce`.
`order` is the first object in the `orders` array:
  { id: 1, total: 45 }
The function returns `sum + order.total`, which is:
  0 \+ 45

So the first iteration returns:

45
```

After this iteration, `45` becomes the new value of `sum` for the next iteration.
