
// Calculate Total Cart Price:
//  Find the total price of all products in a shopping cart.

// Input:
// [
//     {name:"Laptop", price:50000},
//     {name:"Mouse", price:800},
//     {name:"Keyboard", price:1500}
// ]


// Output: 52300
let a=[
    {name:"Laptop", price:50000},
    {name:"Mouse", price:800},
    {name:"Keyboard", price:1500}
]
let sum1=0
for(let i of a){
    sum1+=i.price
}
console.log(sum1)
let w=a.reduce((aru,cv)=>{return aru+cv.price},0)
console.log(w)
