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
