//sum of the perfect numbers in array
let arr=[6,28,9,12,15]
let sum2=0
for(let i=0;i<=arr.length-1;i++){
    let sum1=0
    for(let j=0;j<arr[i];j++){
        if (arr[i]%j==0){
            sum1+=j
        }

    }
    if (sum1==arr[i]){
        sum2+=arr[i]
    }

}
console.log("sum of the perfect numbers",sum2)
//averge of the prime numbers
let a=[2,3,7,12,13,24,45]
let count=0
let sum3=0
for(let j=0;j<=a.length-1;j++){
    let sum1=a[j]
    let sum2=0
    for(let i=0;i<=sum1;i++){
        if (sum1%i==0){
            sum2+=1
        }

    }
    if (sum2==2){
        count+=1
        sum3+=a[j]
    }

    
}
let average=parseInt(sum3/count)
console.log("average of the prime numbers in the list is : ",average)

