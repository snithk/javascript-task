// let a=new Map()
// a.set(1,2)
// a.set(3,4)
// a.set("a","b")
// console.log(a)
// console.log(a.get("a"))
// console.log(a.has(1))
// a.delete(1)
// console.log(a)
// console.log(a.size)
// let b=a.keys()
// console.log(b)
// let c=a.values()
// console.log(c)
// console.log(a.entries())

// console.log(a);
// for(let  [k,v] of a){
//     console.log(k,v)
// }
// a.forEach( function (keys,values){
//     console.log( values,keys);
// })
let q={
    name1:"snithik",
    age:21,
    course:"Python"
}
for(let i in q){
    console.log(i)
}
for(let [k,v] of Object.entries(q)){
     console.log(k,v)
}
ui