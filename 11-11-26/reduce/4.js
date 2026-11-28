// Count Even Numbers:
//  Count how many even numbers are present in an array.

// Input: [10, 15, 20, 25, 30, 35]

// Output: 3
let a=[10, 15, 20, 25, 30, 35]
let b=0
for(let i of a){
    if(i%2==0){
        b=b+1
    }
}
console.log(b)

let reduce1=a.reduce((aru,cv)=>(cv%2==0)?++aru:aru,0)
console.log(reduce1)