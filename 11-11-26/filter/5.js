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







