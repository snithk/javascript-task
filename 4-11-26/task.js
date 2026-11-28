// second largest number in the array using the foreach 
let l=0
let s=0
arr.forEach((cv)=>{
    if (cv>l){
        s=l
        l=cv
    }
});
console.log(s)
//call back functions
//1 Create a function greetUser() that accepts a name
//  and a callback function. Print the name using the callback.

function greetUser(func) {
    func()
}
greetUser(()=>console.log("hello call back "))
//Create a function calculate() that accepts two numbers 
// and a callback to perform addition.
function calculate(func,a,b) {
    func(a,b)
}
calculate((a,b)=>console.log(a+b),10,20)
//Write a callback function to check whether a number is even or od
function  check_whether(func,a){
    return func(a)
}
console.log(check_whether((a)=>a%2==0,20))
//Create a callback function 
// that finds the largest of two numbers.
function findLargest(func,a,v){
    return func(a,v)
}
let a=findLargest((a,v)=>{return (a>v)?`${a} is greater then ${b}`:`${b} is greater then ${a}`
},10,20)
print(a)
//Write a function that accepts a string and a callback to convert it to uppercase.
function uppercase(func,a){
    return func(a)
}
uppercase((a)=>a.toUpperCase(),"javascript")
//Create a function called processArray() 
// that accepts an array and a callback function.
function processArray(nums,func){
    a=[]
    for(let i of nums){
        a.push(func(i))
    }
    return a
}
nums=[1,2,3,4,5]
print(processArray(nums,(i)=>i*i))
//Create a function called filterArray() that accepts an array and a callback.
//The callback should return true for numbers greater than 10.
let nums=[1,2,3,4,5,12,34]
function filterArray(nums, callback){
    let d=[]
    for(let i of nums){
       if (callback(i)){
            d.push(i)
       }
    }
    return d
}
let w=filterArray(nums,(i)=>i*i)
console.log(w)
//Create a function called calculateSum() 
// that accepts an array and a callback function.
// let nums=[1,2,3,4,5,12,34]
function calculateSum(nums,func){
    let sum1=0
    for (let i of nums){
        sum1= func(i,sum1)
    }
    return sum1
   
}
console.log(calculateSum(nums,(i,sum1)=>sum1=i+sum1))

//Create a HOF that accepts two numbers and a 
// callback to perform addition,
//  subtraction, multiplication, or division.
function calculate1(a,b,operator){
    if (operator=="+"){
        return add(a,b)
    }
    else if (operator=="-"){
        return  sub(a,b)
    }
    else  if (operator=="*"){
        return mul(a,b)
    }
    else  if (operator=="+"){
        return div(a,b)
    }
    else{
        return "no opatot is mathed"
    }
}

function add(a,b){
    return a+b
}
function sub(a,b){
    return a-b
}
function mul(a,b){
    return a*b
}
function div(a,b){
    return a/b
}
let e=calculate1(10,20,"+")
print(e)
//Create a higher-order function called countEven() tha
function counteven(nums,func){
    let count=0
    for(let i of nums){
        count+=func(i)
    }
    return count
}
// let nums=[1,2,3,4,5]
console.log(counteven(nums,(i)=>i%2==0))
// Create a higher-order function called calculatePrice() that:
// - Accepts a price and a callback.
// - The callback applies a 10% discount.
// - Returns the final price.
function calculatePrice(price,discount){
    return p-discount(price)
}
print(calculate(1000,(p)=>p*(10/100)))
