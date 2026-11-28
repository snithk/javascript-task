//without input and with return
let pattern1=()=>{
    let a=""
    for(let i=1;i<=5;i++){
        for(let k=5;k>=i;k--){
            a+="  "
        }
        for(let j=1;j<=i;j++){
            a+=j+" "
        }
     a+="\n"
    }
   
    console.log(a)

}
pattern1()

//smallest digit in the number
let small=() =>{
    let num = 23491
    let smallest = 9;

    while (num > 0) {
        let digit = num % 10;

        if (digit < smallest) {
            smallest = digit;
        }

        num = Math.floor(num / 10);
    }

    console.log("Smallest digit:", smallest);
}

small();
let sumDigits=()=>{
    let num = 1234;
    let sum = 0;

    while (num > 0) {
        let digit = num % 10;
        sum += digit;

        num = Math.floor(num / 10);
    }

    console.log("Sum:", sum);
}

sumDigits();
//with input and with out return
//reverse the number
let reverse=n=>{
    let sum=0
    while(n>0){
        let d=n%10
        sum=sum*10+d
        n=parseInt(n/10)
    }
    console.log(sum)
}
reverse(123)
//count the even difits in the number
let countEven=num =>{
   
    let count = 0;

    while (num > 0) {
        let digit = num % 10;

        if (digit % 2 == 0) {
            count++;
        }

        num = Math.floor(num / 10);
    }

    console.log("Even digits:", count);
}

countEven(23457);
//product of the digit
let productDigits=num=> {
    let product = 1;

    while (num > 0) {
        let digit = num % 10;
        product *= digit;

        num = Math.floor(num / 10);
    }

    console.log("Product:", product);
}

productDigits(234);
//with out input and with return 
//sum of the fibinooci series
let fib=()=>{
    let a=0
    let b=1
    let n=7
    for(let i=0;i<=n;i++){
        c=a
        a=a+b
        b=a
    }
    return a
}
console.log(fib())
//count the multiples of 3
let countMultiples=() =>{
    let count = 0;

    for (let i = 1; i <= 30; i++) {
        if (i % 3 == 0) {
            count++;
        }
    }

    return count;
}

console.log(countMultiples());
//count vowels
let countVowels=()=>{
    let str = "programming";
    let count = 0;

    for (let i = 0; i < str.length; i++) {
        if (
            str[i] == "a" ||
            str[i] == "e" ||
            str[i] == "i" ||
            str[i] == "o" ||
            str[i] == "u"
        ) {
            count++;
        }
    }

    return count;
}

console.log(countVowels());
//with input and with return 

//Check whether digits are in increasing order
// 123459
// Return "Increasing".
let a=n=>{
    let t=true
    let c=n%10
    n=parseInt(n/10)
    while(n>0){
        let d=n%10
        if(d>c){
            t=false
            break
    
        }
        c=d
        n=parseInt(n/10)
    }
    if(t){
        return "Increasing order"
    }
    else{
         return "not in Increasing order"
    }
}
let w=a(12354)
console.log(w)
//Difference between sum of even and odd digits
let difference=n=> {
    let even = 0;
    let odd = 0;

    while (n > 0) {
        let digit = n % 10;

        if (digit % 2 == 0) {
            even += digit;
        } else {
            odd += digit;
        }

        n = Math.floor(n / 10);
    }

    return even - odd;
}

console.log(difference(12342113));
//remove the zero from the digit
let removeZeros=n=> {
    let result = 0;
    let place = 1;

    while (n > 0) {
        let digit = n % 10;

        if (digit != 0) {
            result = digit * place + result;
            place *= 10;
        }

        n = Math.floor(n / 10);
    }

    return result;
}


console.log(removeZeros(102032211));