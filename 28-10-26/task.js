// # Reverse Strings: Reverse each string in the given array and store the reversed strings in a new array.
let arr=["hero","zero","sas","mom"]
let revesearr=[]
for(let i=0;i<=arr.length-1;i++){
     let w=arr[i]
    let r=w.length-1
    let q =""
   
    while(r>=0){
        q+=w[r]
        r-=1

    }
    revesearr[i]=q
    
}
console.log(revesearr)
//Palindrome Strings: Find all palindrome strings in the given array and store them in a new array.

let paliarray=[]
let j=0
for(let i=0;i<=arr.length-1;i++){
     let w=arr[i]
    let r=w.length-1
    let q =""
   
    while(r>=0){
        q+=w[r]
        r-=1

    }
    if (arr[i]==q){
        
        paliarray[j]=q
        j+=1
    }
    
}
console.log(paliarray)

//Convert to Uppercase: Convert each string in the given array to uppercase and store the results in a new array.

let arr2=[]

for(let i=0;i<=arr.length-1;i++){
    let a=arr[i]
    let q=""
    for(let j=0;j<=a.length-1;j++){
         let  e= a[j].charCodeAt(0)-32
         
         q+=String.fromCharCode(e)
    }
    console.log(q)
    arr2[i]=q

}
console.log(arr2)
//Store Vowel Counts in an Object: Create an object where each string is a key and its vowel count is the value.

let arr3= new Map()

for(let i=0;i<=arr.length-1;i++){
    let a=arr[i]
    let q=""
    let c=0
    for(let j=0;j<=a.length-1;j++){
         if (a[j]=="a" ||a[j]=="A" || a[j]=="e"|| a[j]=="E"||a[j]=="I"||a[j]=="i" || a[j]=="o" || a[j]=="O" || a[j]=="U" ||a[j]=="u"){
            c+=1
         }
         q+=a[j]

    }
    console.log(q)
    arr3[q]=c

}
console.log(arr2)

//Count Vowels: Count the vowels in each string of the given array and display the count for each string.
for(let i=0;i<=arr.length-1;i++){
    let a=arr[i]
    let q=""
    let c=0
    for(let j=0;j<=a.length-1;j++){
         if (a[j]=="a" ||a[j]=="A" || a[j]=="e"|| a[j]=="E"||a[j]=="I"||a[j]=="i" || a[j]=="o" || a[j]=="O" || a[j]=="U" ||a[j]=="u"){
            c+=1
         }
         q+=a[j]

    }
    console.log(q,":",c)
    

}
//Store Word Lengths in an Object: Create an object where each word in the given string is a key and its length is the value.
let str1 = "Welcome to Javascript";
let map1=new Map()
str1+=" "
let q=""
for(let i=0;i<=str1.length-1;i++){
    let a=str1[i]

    if (a ==" "){
        map1[q]=q.length
        q=""
       
    }
    else{
        q+=str1[i]
    }
}
console.log(map1)

