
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