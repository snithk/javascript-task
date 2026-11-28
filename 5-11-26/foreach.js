// //for each
// Print each element of the array along with its index.
let nums = [10, 20, 30, 40, 50];
nums.forEach((cv,i)=>console.log(i,cv))
//Find the sum of all elements using forEach().
let sum=0
nums.forEach(cv=>{sum=sum+cv})
console.log(sum)
//
//Print only the even numbers from the array.
nums.forEach(cv=>{
    if (cv%2==0){
        console.log(cv)
    }
 })
// Question 4 – Create a New Array
// Create a new array containing the squares of all elements using forEach().
let num = [2, 3, 4, 5];
let a=[]
num.forEach((cv,i)=>{
    a[i]=cv**2

})
console.log(a)
// Question 5 – Array of Objects
// Print the names of students who scored more than 75 marks.
let students = [
    { name: "Ravi", marks: 80 },
    { name: "Sneha", marks: 65 },
    { name: "Raj", marks: 90 },
    { name: "Akhil", marks: 70 }
];
students.forEach(cv=>{
    if (cv.marks>75){
        console.log(cv.name)
    }
})
//Question 6 – Frequency Count
//Count how many times each element appears in the array.
let n = [1, 2, 2, 3, 1, 2, 4, 3];
let d=new Map()
n.forEach((cv)=>{
        if (d.has(cv)){
            let e=d.get(cv)
            d.set(cv,e+1)
        }
        else{
            d.set(cv,1)
        }
})
console.log(d)