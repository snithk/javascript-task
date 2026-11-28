
// **2. Transform Names**

// Convert names into uppercase and filter names having more than 5 characters.

// Input: `["Ram", "Rahul", "Priya", "John", "Krishna"]`

// Output: `["RAHUL", "KRISHNA"]`
let a=["Ram", "Rahul", "Priya", "John", "Krishna"]
let b=a.filter(cv=>cv.length>=5).map(cv=>cv.toUpperCase())
console.log(b)