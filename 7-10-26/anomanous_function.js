//without input and return
let pattern1=function(){
    let a=""
    for(let i=1;i<=5;i++){
        for(let j=1;j<=i;j++){
            a+=j+" "
            

        }
        a+="\n"
    }
    console.log(a)
}
//pattern1()
// 5 4 3 2 1 
// 5 4 3 2 
// 5 4 3 
// 5 4 
// 5 
let pattern2=function(){
    let a=""
    for(let i=1;i<=5;i++){
        for(let j=5;j>=i;j--){
            a+=j+" "
            

        }
        a+="\n"
    }
    console.log(a)
}
//pattern2()
//         5 
//       5 4 5 
//     5 4 3 4 5 
//   5 4 3 2 3 4 5 
// 5 4 3 2 1 2 3 4 5 
let pattern3=function(){
    let a=""
    for(let i=5;i>=1;i--){
        for(let k=1;k<=i;k++){
            a+="  "
        }
        for(let j=5;j>=i;j--){
            a+=j+" "
            

        }
        for(let u=i;u<5;u++){
            a+=u+1+" "
        }
        a+="\n"
    }
    console.log(a)
}
//pattern3()
//with input and with out return
//print the odd values index values in the string
let a=function(w){
    let n = w.length
    i=0
    let a=""
    while (i<n){
        if (i%2!=0){
            a+=w[i]
        }
        i++
        
    }
    console.log(a)
}
//a("snithik")
//Check Whether a Number Contains Only Even Digits
let check_even=function(n){
    let a=true
    while(n>0){
        d=n%10
        if(d%2!=0){
            a=false
            break
        }
        n=parseInt(n/10)
    }
    console.log(a)


}
// check_even(319)
//Find the Difference Between First and Last Digit
let difference=function (a){
    let l=a%10
    let f=0
    a=parseInt(a/10)
    while(a>1){
        f=a%10
        a=parseInt(a/10)
    }
    console.log(f-l)
}
// difference(92121)

//with out input and with return
// Write a program to check whether a number is an automorphic number.
let Automorphic=function(){
    let a=25
    let b=a*a
    let c=""
    while(a>0){
    if(a%10 != b%10){
        c=("Not Automorphic number")
        break
    }
    a=parseInt(a/10)
    b=parseInt(b/10)

    }
    c="Automorphic number"
    return c

    
}
console.log(Automorphic())
// 1 2 3 4 5
// 1       5
// 1       5
// 1       5
// 1 2 3 4 5
let pattern4=function(){
    let a=""
    for(let i=1;i<=5;i++){
        
        for(let j=1;j<=5;j++){
            if(i==1 || i==5 ||j==1 || j==5){
                a+=j+" "
            }
            else{
                a+="  "
            }
        }
        a+="\n"
    }
    return a
}
console.log(pattern4())
function pattern5() {
    let a = "";

    for (let i = 5; i >= 1; i--) {
        for (let j = 1; j <= i; j++) {
            a += "* ";
        }
        a += "\n";
    }

    return a;
}

console.log(pattern5());
//with input and with return 
//coun the number in the digit
let count=function (n){
    let count=0
    while(n>0){
        count+=1
        n=parseInt(n/10)
    }
    return count

}
console.log(count(1234));
//Check Strong Number
let strong_number=function(n){
    let b=n
    let sum=0
    while (n>0){
        let a=n%10
        let mul=1
        for(let i=1;i<=a;i++){
        mul*=i
        
    }
    sum+=mul
    n=parseInt(n/10)
    }
    if (sum==b){
    return("strong number")
    }
    else{
      return("not a strong number")
    }   

}
console.log(strong_number(145))
//second largest digit 
let second_largest=function(n){
    let l = -Infinity;
let s = -Infinity;

let num1 =n

while (num1 > 0) {
    let a = num1 % 10;

    if (a > l) {
        s = l;
        l = a;
    } 
    else if (a > s && a != l) {
        s = a;
    }

    num1 = Math.floor(num1 / 10);
}

return s
}


