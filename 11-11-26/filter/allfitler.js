// Filter Duplicate Elements
// Extract elements appearing more than once in an array. Return each duplicate only once.

// Input: [10, 20, 30, 20, 40, 10, 50, 30]

// Output: [10, 20, 30]
let a= [10, 20, 30, 20, 40, 10, 50, 30]
let b=[]
for(let i of a){
    if  (!b.includes(i)){
        b.push(i)
    }
}
console.log(b)
//using the Filter
let filtera=a.filter((cv,i)=>a.indexOf(cv)==i)
console.log(filtera)
// Filter Prime Numbers
// Filter and return only prime numbers from an array.

// Input: [2, 4, 5, 8, 11, 15, 17, 20, 23]

// Output: [2, 5, 11, 17, 23]
let a=[2, 4, 5, 8, 11, 15, 17, 20, 23]
let b=[]
for (let i of a){
    let sum1=0
    for(let j=1;j<=i;j++){
        if (i%j==0){
        sum1+=1
        }
    }
    if (sum1==2){
        b.push(i)
    }
}
console.log(b)
// Filter Palindrome Strings
// Filter words that read the same forward and backward.

// Input: ["madam", "hello", "level", "world", "radar"]

// Output: ["madam", "level", "radar"]
let a= ["madam", "hello", "level", "world", "radar"]
let c=[]
for(let i of a){
    b=""
    for(let j=i.length-1;j>=0;j--){
        b+=i[j]
    }
    if (i==b){
        c.push(i)
    }
}
console.log(c)
//using the Filter
let d=a.filter(cv=>cv===cv.split("").reverse().join(""))
console.log(d)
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
// Filter Products
// Filter products whose price is below ₹2,000, rating is above 4, and stock is available.

// Input:
// [
//     {name:"Laptop", price:50000, rating:4.5, stock:true},
//     {name:"Mouse", price:800, rating:4.2, stock:true},
//     {name:"Keyboard", price:1500, rating:3.8, stock:true},
//     {name:"Headphones", price:1800, rating:4.5, stock:false},
//     {name:"Speaker", price:1200, rating:4.3, stock:true}
// ]


// Output: Mouse and Speaker.
let a=[
    {name:"Laptop", price:50000, rating:4.5, stock:true},
    {name:"Mouse", price:800, rating:4.2, stock:true},
    {name:"Keyboard", price:1500, rating:3.8, stock:true},
    {name:"Headphones", price:1800, rating:4.5, stock:false},
    {name:"Speaker", price:1200, rating:4.3, stock:true}
]
b=[]
for(let i of a){
    if(i.price<2000 && i.rating>4 && i.stock===true){
        b.push(i.name)
    }
}
console.log(b)
//using Filter
let filterb=a.filter(cv=>(cv.price<2000 && cv.rating>4 && cv.stock===true)).map(cv=>cv.name)

console.log(filterb)







