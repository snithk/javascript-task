// Hello @everyone,

// # JavaScript Method Chaining – 8 Coding Questions

// **Note:** Solve these questions using different combinations of `map()`, `filter()`, `forEach()`, and `reduce()`.

// **1. Even Number Squares**

// Filter even numbers, calculate their squares, and print the results.

// Input: `[1, 2, 3, 4, 5, 6, 7, 8]`

// Output: `[4, 16, 36, 64]`
let a=[1, 2, 3, 4, 5, 6, 7, 8]
let b=a.filter(cv=>cv%2==0).map(cv=>cv**2)
console.log(b)