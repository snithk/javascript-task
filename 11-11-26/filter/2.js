// Filter Prime Numbers
// Filter and return only prime numbers from an array.

// Input: [2, 4, 5, 8, 11, 15, 17, 20, 23]

// Output: [2, 5, 11, 17, 23]
let a=[2, 4, 5, 8, 11, 15, 17, 20, 23]
let b=[]
for (let i of a){
    let sum1=0
    for(let j=1;j<=i;j++){
        if (i%j==0){
        sum1+=1
        }
    }
    if (sum1==2){
        b.push(i)
    }
}
console.log(b)
