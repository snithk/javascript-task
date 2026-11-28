//1. Filter even numbers
let nums = [10, 15, 20, 25, 30];
// Output: [10, 20, 30]
let a=nums.filter(cv=>cv%2==0)
console.log(a)
//2. Filter numbers greater than 50
let n = [20, 60, 45, 80, 100];
// Output: [60, 80, 100]
let b=n.filter(cv=>cv>50)
console.log(b)
//3. Filter names with more than 4 characters
let names = ["Ravi", "Akhil", "Raj", "Snithik"];
// Output: ["Akhil", "Snithik"]
let c=names.filter(cv=>cv.length>4)
console.log(c)
//4. Filter students who scored above 75
let students = [
    { name: "Ravi", marks: 80 },
    { name: "Akhil", marks: 65 },
    { name: "Raju", marks: 90 }
];
// Output: Ravi and Raju objects
let d=students.filter(cv=>cv.marks>75) .map(cv=>cv.name)