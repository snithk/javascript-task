// Find the Most Frequent Element:
//  Find the element that appears the maximum number of times in an array.

// Input: [1, 2, 3, 2, 4, 2, 5, 3]

// // Output: 2
let a=[1, 2, 3, 2, 4, 2, 5, 3]
let b={}
for(let i of a){
    if (b[i]){
        b[i]=b[i]+1
    }
    else{
        b[i]=1
    }
}
console.log(b)
let c=Object.keys(b)
let d=c[0]
for(let i=0;i<c.length-1;i++){
    if (b[c[i+1]]>b[d]){
        d=c[i+1]
    }
}
console.log(d)


let w=a.reduce((aru,cv)=>{
    count1=a.filter(x=>x===aru).length
    count2=a.filter(x=>x===cv).length
    return (count2>count1)? cv : aru
})
console.log(w)
