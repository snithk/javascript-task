// **6. Calculate Total Marks**

// Filter students scoring above 60 and calculate their total marks using `reduce()`.

// Input: `[85, 45, 75, 55, 90]`

// Output: `250`

let a=[85, 45, 75, 55, 90]
let b=a.filter(cv=>cv>60).reduce((aru,cv)=>aru+cv,0)
console.log(b)