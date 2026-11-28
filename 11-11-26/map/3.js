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
