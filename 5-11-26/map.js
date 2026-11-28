let nums = [2, 4, 6, 8];
//1. Square numbers
let a=nums.map(cv=>cv**2)
console.log(a)
//2. Convert names to uppercase
let names = ["ravi", "raju", "akhil"];
// Output: ["RAVI", "RAJU", "AKHIL"]
let b=names.map(cv=>cv.toUpperCase())
console.log(b)
//3. Add 10 to each number
let c=nums.map(cv=>cv+10)
console.log(c)
//4. Extract student names
let students = [
    { name: "Ravi", marks: 80 },
    { name: "Akhil", marks: 65 },
    { name: "Raju", marks: 90 }
];
let d=students.map(cv=>cv.name)
console.log(d)
//4. Extract student names
let prices = [100, 200, 500];

// Output: [118, 236, 590]
let w=prices.map(cv=>cv+(cv*18/100))
console.log(w)
//6. Convert numbers into objects
let n = [10, 20, 30];
d=new Map()
let q=n.map(cv=>{return{Value:cv}})
console.log(q)

