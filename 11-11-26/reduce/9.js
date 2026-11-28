// Count Vowels:
//  Count the total number of vowels present in an array of strings.

// Input: ["javascript", "react", "python", "java"]

// Output: 8
let a=["javascript", "react", "python", "java"]
let b=["a","i","e","o","u"]
let count=0
for(let i of a){
    for(let j of i){
        if (b.includes(j)){
            count+=1
        }
    }
}
console.log(count)
//reduce 
let d=a.reduce((aru,cv)=>{
    let r=[...cv]
    let e=r.reduce((count,ch)=>{
        return (aru[0].includes(ch))?++count:count
         },0)
    aru[1]=aru[1]+e
    return aru

},[["a","i","e","o","u"],0])
console.log(d[1])