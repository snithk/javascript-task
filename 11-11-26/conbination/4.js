// **4. Product Discount**

// Apply a 10% discount and filter products whose discounted price is above ₹1,000.

// Input: `[{name:"Mouse",price:800}, {name:"Keyboard",price:1500}, {name:"Monitor",price:12000}, {name:"Speaker",price:900}]`

// Output: Keyboard – ₹1350, Monitor – ₹10800.
let a=[{name:"Mouse",price:800}, {name:"Keyboard",price:1500}, {name:"Monitor",price:12000}, {name:"Speaker",price:900}]
let b=a.map(cv=>{cv.price=cv.price-(cv.price*10/100)
        return cv}).filter(cv=>cv.price>1000)
console.log(b)