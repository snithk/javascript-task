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

// Find Second Largest:
//  Find the second-largest element in an array using reduce().

// Input: [10, 50, 30, 80, 60]

// Output: 60
let a=[10, 50, 30, 80, 60]
let b=0
let d=0
for(let i of a){
    if(i>b){
        d=b
        b=i
    }
    else if(i>d && b>d){
        d=i
    }
    

}
console.log(d)
let e=a.reduce((arr,cv)=>{
      if(cv>arr[0]){
        arr[1]=arr[0]
        arr[0]=cv
    }
    else if(cv>arr[1] && arr[0]>arr[1]){
        arr[1]=cv
    }
    return arr
},[-Infinity,-Infinity])
console.log(e[1])


// Sum of Object Properties:
//  Calculate the total marks of all students.

// Input:
// [
//     {name:"Rahul", marks:80},
//     {name:"Priya", marks:90},
//     {name:"Arjun", marks:70}
// ]


// Output: 240
let a= [
    {name:"Rahul", marks:80},
    {name:"Priya", marks:90},
    {name:"Arjun", marks:70}]
let sum1=0
for(let i of a){
    sum1+=i.marks
}
console.log(sum1)
let w=a.reduce((aru,cv)=>{return aru+cv.marks},0)
console.log(w)

// Calculate Total Cart Price:
//  Find the total price of all products in a shopping cart.

// Input:
// [
//     {name:"Laptop", price:50000},
//     {name:"Mouse", price:800},
//     {name:"Keyboard", price:1500}
// ]


// Output: 52300
let a=[
    {name:"Laptop", price:50000},
    {name:"Mouse", price:800},
    {name:"Keyboard", price:1500}
]
let sum1=0
for(let i of a){
    sum1+=i.price
}
console.log(sum1)
let w=a.reduce((aru,cv)=>{return aru+cv.price},0)
console.log(w)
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