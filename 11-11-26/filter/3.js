// Filter Palindrome Strings
// Filter words that read the same forward and backward.

// Input: ["madam", "hello", "level", "world", "radar"]

// Output: ["madam", "level", "radar"]
let a= ["madam", "hello", "level", "world", "radar"]
let c=[]
for(let i of a){
    b=""
    for(let j=i.length-1;j>=0;j--){
        b+=i[j]
    }
    if (i==b){
        c.push(i)
    }
}
console.log(c)
//using the Filter
let d=a.filter(cv=>cv===cv.split("").reverse().join(""))
console.log(d)