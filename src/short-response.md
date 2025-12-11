# Short Responses

For this short response assignment, aim to write a response with the following qualities (your instructor will give you feedback on these areas):

- [] Addresses all parts of the prompt
- [] Accurately uses relevant technical terminology
- [] Is free of grammar and spelling mistakes (double check with grammarly!)
- [] Uses markdown to enhance readability (preview in VS Code with Command/Control + Shift + V)
- [] Is easy to comprehend

For each prompt below, write your response in the space provided. Aim to answer each prompt in 2-5 concise sentences. Make sure to preview your markdown to check how it is rendered before submitting.

## Prompt 1

### Read the following code:

```js
const playlist1 = { name: "My Favorites", songCount: 10 };
const playlist2 = playlist1;
playlist2.songCount = 15;
console.log(playlist1.songCount);
```

### Response 1

### Part A: What will be logged to the console? Why?

This will log:

```js
15; //Output for playlist1.songCount
```

When the variable `playlist2` is created, it is assigned a reference to the same object as `playlist1`. Both variables point to the same object, so when `playlist2.songCount` is changed to 15, it modifies the same object that `playlist1` refers to.

#### Part B: How would you modify the code so that reassigning`playlist2.songCount`does NOT affect`playlist1`.songCount? Write the corrected code below your response (we've provided the broken code again for you to fix).

**Corrected Code:**

```js
// fix this!
const playlist1 = { name: "My Favorites", songCount: 10 };
const playlist2 = { ...playlist1 }; //Here I make a shallow copy {...} of playlist1, using the spread operator, this correction creates a separate copy of the object, so modifying playlist2 no longer affects playlist1
playlist2.songCount = 15;
console.log(playlist1.songCount); // This would now print: 10
```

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

I would use filter method for this task.

2. You need to find the student named "Destiny" and update their grade to 90.

I would use find method for this task.

3. You need to calculate the average grade of all students.

I would use reduce method for this task.

4. You need to create an array of strings in the format: "Maya: 92"

I would use forEach method for this task

### Response 2

1. You need to get an array containing only students who scored above 85.

I would use filter method for this task.

2. You need to find the student named "Destiny" and update their grade to 90.

I would use find method for this task.

3. You need to calculate the average grade of all students.

I would use reduce method for this task.

4. You need to create an array of strings in the format: "Maya: 92"

I would use forEach method for this task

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

Your response...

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

#### Part A:

The `grandTotal` would equal 135.

#### Part B:

The `0` is the **initial value** for the accumulator (**sum**). This is important because without it, **sum** would start as the first order object instead of a number, causing the addition to fail and produce incorrect results

#### Part C:

### What is the value of sum?

The starting value of **sum** is `0`.

### What is the value of order?

The value of `order` during the **first iteration** would be 45.

### What gets returned?

It would perfom the equation: `sum (0) += order.total(45)` meaning **sum** is now equal to **45** and moves onto the next element of the array.
