// Count Occurrences:
//  Find the frequency of each element in an array.

// Input: [1, 2, 2, 3, 1, 4, 2, 3]

// Output: {1:2, 2:3, 3:2, 4:1}
let a=[1, 2, 2, 3, 1, 4, 2, 3]
let b={}
for(let i of a){
    if (b[i]){
        b[i]+=1
    }
    else{
          b[i]=1
    }
}

console.log(b)
console.log(b)
//using the reduce and creating the object c

let reducew=a.reduce((aru,cv)=>{
    let d=a.filter(c=>c===cv).length
    aru[cv]=d
    return aru
},{})
console.log(reducew)

//using the reduce
let reduceq=a.reduce((aru,cv)=>{
    aru[cv]=(aru[cv]||0)+1
    return aru
},{})
console.log(reduceq)

