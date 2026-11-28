// **3. Student Marks Processing**

// Filter students scoring above 60 and extract their names.

// Input: `[{name:"Rahul",marks:85}, {name:"Priya",marks:45}, {name:"Arjun",marks:75}, {name:"Sneha",marks:55}, {name:"Kiran",marks:90}]`

// Output: `["Rahul", "Arjun", "Kiran"]
let a=[{name:"Rahul",marks:85}, {name:"Priya",marks:45}, {name:"Arjun",marks:75}, {name:"Sneha",marks:55}, {name:"Kiran",marks:90}]
let b=a.filter(cv=>cv.marks>60).map(cv=>cv.name)
console.log(b)