// Count Positive Numbers:
//  Count how many positive numbers are present in an array.

// Input: [-10, 20, -5, 30, 0, 40, -2]

// Output: 3
let a= [-10, 20, -5, 30, 0, 40, -2]
let count=0
for(let i of a){
    if (i>0){
    count++
    }
}
console.log(count)
let b=a.reduce((a,cv)=>(cv>0)?++a:a,0)
console.log(b)