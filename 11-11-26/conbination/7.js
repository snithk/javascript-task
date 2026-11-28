// **7. Calculate Total Cart Value**

// Apply a 10% discount to every product and calculate the total discounted price using `reduce()`.

// Input: `[50000, 800, 1500]`

// Output: `47070`
let a=[50000, 800, 1500]
let b=a.map(cv=>cv-cv*10/100).reduce((aru,cv)=> aru+cv,0)
console.log(b)