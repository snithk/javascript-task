let a=new Set()
let d=new Set([10,20,30,40,405,234,233444])
a.add(10)
a.add(20)
a.add(30)
console.log(a)
console.log(a)
a.delete(20)
console.log(a)
console.log(a.has(10))
console.log(a.size)
b=a.keys()
console.log(b)
console.log(a.values())
console.log(a.entries())

for(let i of a){
    console.log(i)
}
let c=[...a.union(d)]
console.log(c)
let w=[...a.intersection(d)]
console.log(w)
let r=[...d.difference(a)]
console.log(r)
let t=[...d.symmetricDifference(a)]
console.log(t)
console.log(a.isSubsetOf(d))
console.log(d.isSupersetOf(a))
d.forEach(function(a){
    console.log(a)
})
