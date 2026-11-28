
// Sum of Object Properties:
//  Calculate the total marks of all students.

// Input:
// [
//     {name:"Rahul", marks:80},
//     {name:"Priya", marks:90},
//     {name:"Arjun", marks:70}
// ]


// Output: 240
let a= [
    {name:"Rahul", marks:80},
    {name:"Priya", marks:90},
    {name:"Arjun", marks:70}]
let sum1=0
for(let i of a){
    sum1+=i.marks
}
console.log(sum1)
let w=a.reduce((aru,cv)=>{return aru+cv.marks},0)
console.log(w)
