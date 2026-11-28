// Find Average:
//  Calculate the average of all elements in an array.

// Input: [10, 20, 30, 40, 50]

// Output: 30
let a=[10, 20, 30, 40, 50]
let sum1=0
for(let i of a){
    sum1+=i
}
console.log(sum1/a.length)
let b=a.reduce((a1,cv,i,a)=>a1+cv/a.length,0)
console.log(b)
