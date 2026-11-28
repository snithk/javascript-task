
//remove duplicates forn the arrya with out using predeifined methods
let a=[10,20,30,10,20]
let b=[]

for(let i=0;i<=a.length-1;i++){
    let f=true
    for(let j=0;j<=b.length-1;j++){
        if (a[i]===b[j]){
            f=false
            break
        }
    }
    if(f){
        b[b.length]=a[i]
    }
    
}
console.log(b)
//Iterate Map ->for loop ,For of loop.
let map1=new Map([["name","snithik"],["age",22],["id",1]])
for(let i of map1){
    console.log(i)
}
//output:

//[ 'name', 'snithik' ]
// [ 'age', 22 ]
// [ 'id', 1 ]     
for(let [k,v] of map1){
    console.log(k,v)
}
// output:
// name snithik
// age 22
// id 1
// for in not work diectly and iter using the entries
let k=map1.entries()
for(let i in k){
    console.log(k[i])
}
//for trandtional
let arr = [...map1];

for (let i = 0; i < arr.length; i++) {
    console.log(arr[i]);
}
//check whether keys() and Values() works with Map & Set or Not?
let s=new Set([10,20,30,40,40])
console.log(s.keys())
console.log(s.values())
console.log(map1.keys())
console.log(map1.values())
//ouput:


// Map(3) { 'name' => 'snithik', 'age' => 22, 'id' => 1 }
// [Set Iterator] { 10, 20, 30, 40 }
// [Set Iterator] { 10, 20, 30, 40 }
// [Map Iterator] { 'name', 'age', 'id' }
// [Map Iterator] { 'snithik', 22, 1 }


