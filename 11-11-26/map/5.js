// Add 18% GST to every product price and store it in finalPrice.

// Input: [{name:"Laptop", price:50000}, {name:"Mouse", price:800}, {name:"Keyboard", price:1500}]

// Output: [{name:"Laptop", price:50000, finalPrice:59000}, {name:"Mouse", price:800, finalPrice:944}, {name:"Keyboard", price:1500, finalPrice:1770}]
let products=[{name:"Laptop", price:50000},
                {name:"Mouse", price:800},
                {name:"Keyboard", price:1500}
            ]
// for (let i of products){
//     let gst=i.price*18/100
//     i['finalPrice']=i.price+gst
// }
// console.log(products)
// using the map
let mapp=products.map(cv=>{
    let gst=cv.price*18/100
    cv['finalPrice']=cv.price+gst
    return cv

})
console.log(map)