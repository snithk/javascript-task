// Filter Students
// Filter students whose marks are above 70 and age is below 22.

// Input:
// [
//     {name:"Rahul", marks:85, age:21},
//     {name:"Priya", marks:65, age:20},
//     {name:"Arjun", marks:92, age:23},
//     {name:"Sneha", marks:78, age:19},
//     {name:"Kiran", marks:88, age:21}
// ]


// Output: Rahul, Sneha and Kiran.
let a=[
    {name:"Rahul", marks:85, age:21},
    {name:"Priya", marks:65, age:20},
    {name:"Arjun", marks:92, age:23},
    {name:"Sneha", marks:78, age:19},
    {name:"Kiran", marks:88, age:21}
    ]
let b=[]
for(let i of a){
    if(i.marks>70&& i.age<22){
        b.push(i.name)
    }
}
console.log(b)

//using the Filter

let filterb=a.filter(cv=>(cv.marks>70 && cv.age<22)).map(cv=>cv.name)
     
       
    

console.log(filterb)