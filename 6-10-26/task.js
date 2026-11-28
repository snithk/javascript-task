//with out input and with out return
function welcome(){
    print("welcome to the shop")
}
function print_numbers(){
    let a=""
    for(let i=1;i<=20;i++){
        a+=i+" "
        
    }
    console.log(a)
}
print_numbers()
// 1
// 12
// 123
// 1234
// 12345
function pattern(){
    let a=""
    for(let i=1;i<=5;i++){
        for(let j=1;j<=i;j++){
            a+=j+""
        }
        a+="\n"
    }
    console.log(a)
}
pattern()

//with input and with out return
function check_positive(n){
    if (n>=1){
        console.log(`${n} is a postive integer`)
    }
    else{
         console.log(`${n} is a negative integer`)
    }
}
function multiplication_table(n){
    let a=""
    for (let i=1;i<=10;i++){
        a+=`${n} * ${i} = ${n*i}`
        a+="\n"

    }
    console.log(a)
    

}
multiplication_table(2)
function count_digits(n){
    let count=0
    while (n >0){
        a=n%10
        count+=1
        n=Math.floor(n/10)


    }
    console.log(count)
}
count_digits(234)

// with out input and return
function square(n){
    return `area of the square ${n*n}`
}
let b=square(4)
console.log(b)
function largest(a, b){
    if (a>b){
        return a
    }
    else{
        return b
    }
 }
function factorial(n){
    let a=1
    for (let i=1;i<=n;i++){
        a*=i

    }
    return a
}
function sum_digits(n){
    let sum=0
    while (n>0){
        d=n%10
        sum=sum*10+d
        n=Math.floor(n/10)
    }
    return sum
}
//with input and with return
function add(a, b){
    return `${a} + ${b} =${a+b}`

}
function sum_even(n){
    let a=0
    for (let i=1;i<=n;n++){
        if(i%2==0){
            a+=i
        }
    }
    return a
}
function is_prime(n){
    let sum=0
    for(let i=1;i<=n;i++){
        if(n%i===0){
            sum+=1
        }
    }
    if (sum==2){
        return `${n} is a prime number`
    }
    else{
        return `${n} is not  a prime number`
    }
}
a=is_prime(7)
console.log(a)