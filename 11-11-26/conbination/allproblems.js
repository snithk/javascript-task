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

// **2. Transform Names**

// Convert names into uppercase and filter names having more than 5 characters.

// Input: `["Ram", "Rahul", "Priya", "John", "Krishna"]`

// Output: `["RAHUL", "KRISHNA"]`
let a=["Ram", "Rahul", "Priya", "John", "Krishna"]
let b=a.filter(cv=>cv.length>=5).map(cv=>cv.toUpperCase())
console.log(b)
// **3. Student Marks Processing**

// Filter students scoring above 60 and extract their names.

// Input: `[{name:"Rahul",marks:85}, {name:"Priya",marks:45}, {name:"Arjun",marks:75}, {name:"Sneha",marks:55}, {name:"Kiran",marks:90}]`

// Output: `["Rahul", "Arjun", "Kiran"]
let a=[{name:"Rahul",marks:85}, {name:"Priya",marks:45}, {name:"Arjun",marks:75}, {name:"Sneha",marks:55}, {name:"Kiran",marks:90}]
let b=a.filter(cv=>cv.marks>60).map(cv=>cv.name)
console.log(b)
// **4. Product Discount**

// Apply a 10% discount and filter products whose discounted price is above ₹1,000.

// Input: `[{name:"Mouse",price:800}, {name:"Keyboard",price:1500}, {name:"Monitor",price:12000}, {name:"Speaker",price:900}]`

// Output: Keyboard – ₹1350, Monitor – ₹10800.
let a=[{name:"Mouse",price:800}, {name:"Keyboard",price:1500}, {name:"Monitor",price:12000}, {name:"Speaker",price:900}]
let b=a.map(cv=>{cv.price=cv.price-(cv.price*10/100)
        return cv}).filter(cv=>cv.price>1000)
console.log(b)
// **5. Employee Salary**

// Filter employees with experience above 2 years and increase their salary by 10%.

// Input: `[{name:"Rahul",salary:30000,experience:1}, {name:"Priya",salary:40000,experience:3}, {name:"Arjun",salary:50000,experience:5}, {name:"Sneha",salary:35000,experience:2}]`

// Output: Priya – ₹44000, Arjun – ₹55000.
let a=[{name:"Rahul",salary:30000,experience:1}, 
        {name:"Priya",salary:40000,experience:3}, 
        {name:"Arjun",salary:50000,experience:5}, 
        {name:"Sneha",salary:35000,experience:2}]
let b=a.map(cv=>{
        cv.salary=cv.salary+(cv.salary-(cv.salary*10/100))
        return cv
}).filter(cv=>(cv.experience>2)

)
console.log(b)
// **6. Calculate Total Marks**

// Filter students scoring above 60 and calculate their total marks using `reduce()`.

// Input: `[85, 45, 75, 55, 90]`

// Output: `250`

let a=[85, 45, 75, 55, 90]
let b=a.filter(cv=>cv>60).reduce((aru,cv)=>aru+cv,0)
console.log(b)
// **7. Calculate Total Cart Value**

// Apply a 10% discount to every product and calculate the total discounted price using `reduce()`.

// Input: `[50000, 800, 1500]`

// Output: `47070`
let a=[50000, 800, 1500]
let b=a.map(cv=>cv-cv*10/100).reduce((aru,cv)=> aru+cv,0)
console.log(b)

// **8. Count Products by Category**

// Filter available products and count the products in each category using `reduce()`.

// Input:
// ```javascript
// [
//     {name:"Laptop", category:"Electronics", stock:true},
//     {name:"Mouse", category:"Electronics", stock:true},
//     {name:"Shirt", category:"Fashion", stock:false},
//     {name:"Shoes", category:"Fashion", stock:true},
//     {name:"Mobile", category:"Electronics", stock:false}
// ]
// ```

// Output:
// ```javascript
// {Electronics:2, Fashion:1}
let a=[
    {name:"Laptop", category:"Electronics", stock:true},
    {name:"Mouse", category:"Electronics", stock:true},
    {name:"Shirt", category:"Fashion", stock:false},
    {name:"Shoes", category:"Fashion", stock:true},
    {name:"Mobile", category:"Electronics", stock:false}
    ]
let b=a.filter(cv=>cv.stock===true).reduce((aru,cv)=>{
    aru[cv.category]=(aru[cv.category]||0)+1
    return aru
},{})
console.log(b)