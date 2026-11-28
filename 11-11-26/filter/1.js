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