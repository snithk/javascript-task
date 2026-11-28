// Note: First solve these questions using traditional loops and pure logic without array methods. Then solve them again using map().

// Square and Cube


// Convert every number into an object containing its square and cube.

// Input: [2, 3, 4, 5]

// Output: [{square:4, cube:8}, {square:9, cube:27}, {square:16, cube:64}, {square:25, cube:125}]
let a=[2,3,4,5]
let b=[]
for(let i of a){
    let d={}
   
    let sq=i**2
    let cu=i**3
    d["square"]=sq
    d["cube"]=cu
  
    b.push(d)
    d={}



}
console.log(b)
//using the map
let mapa=a.map(cv=>({ 'square': cv**2,
                'cube': cv**3}))
console.log(mapa)
// Convert every word into uppercase and store its length.

// Input: ["javascript", "react", "python", "java"]

// Output: [{name:"JAVASCRIPT", length:10}, {name:"REACT", length:5}, {name:"PYTHON", length:6}, {name:"JAVA", length:4}]
let a=["javascript", "react", "python", "java"]
let b=[]
for(let i of a){
    let d={}
   
   
    d["name"]=i
    d["length"]=i.length
  
    b.push(d)
    d={}



}
console.log(b)
let mapa=a.map(cv=>({ 'name': cv,
                'length': cv.length}))
console.log(mapa)
// Extract Full Names


// Combine firstName and lastName of every employee.

// Input:
// [
//  {firstName:"Rahul", lastName:"Sharma"},
//  {firstName:"Priya", lastName:"Reddy"},
//  {firstName:"Arjun", lastName:"Kumar"}
// ]

// Output: ["Rahul Sharma", "Priya Reddy", "Arjun Kumar"]
let a=[
    {firstName:"Rahul", lastName:"Sharma"},
    {firstName:"Priya", lastName:"Reddy"},
    {firstName:"Arjun", lastName:"Kumar"}
    ]
b=[]
for (let i of a){

   b.push(i.firstName+" "+i.lastName)
}

console.log(b)

let c=a.map(cv=>{
    let name1=cv.firstName
    let ln=cv.lastName
    
    return name1+" "+ln

})
console.log(c)
// Update Student Results


// Add a result property. Marks 40 or above = "Pass", otherwise "Fail".

// Input: [{name:"Rahul", marks:85}, {name:"Priya", marks:32}, {name:"Arjun", marks:65}]

// Output: [{name:"Rahul", marks:85, result:"Pass"}, {name:"Priya", marks:32, result:"Fail"}, {name:"Arjun", marks:65, result:"Pass"}]
let details= [{name:"Rahul", marks:85}, {name:"Priya", marks:32}, {name:"Arjun", marks:65}]
// for (let i of details){
//    if (i.marks>=40){
//     i["result"]="Pass"
//    }
//    else{
//     i["result"]="Fail"
//    }
// }
// console.log(details)
//using the map
let mapd=details.map(cv=>{
     if (cv.marks>=40){
        cv["result"]="Pass"
   }
   else{
    cv["result"]="Fail"
   }
   return cv
})
console.log(mapd)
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
// Character Increment


// Increment every character by one alphabet position.

// Input: ["abc", "hero"]

// Output: ["bcd", "ifsp"]
let alpha= ["abc", "hero"]
let d=[]
for(let i of alpha){
    let b=""
    for(let j of i){
        let d=j.charCodeAt(0)+1
        b+=(String.fromCharCode(d))

    }
    d.push(b)

}
console.log(d)

//using the map using traditional loop
let mapa=alpha.map(cv=>{
    let b=""
    for(let j of cv){
        let d=j.charCodeAt(0)+1
        b+=(String.fromCharCode(d))

    }
   
    return b

})
console.log(mapa)
//using the map with out traditional loop
let mapt=alpha.map(cv=>
    cv.split("").map(ch=>{
        return String.fromCharCode(ch.charCodeAt(0)+1)
        
    }).join("")
)

console.log(mapt)


