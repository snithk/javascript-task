let a={1:2,name:"ravi",age:22,grnder:"male"}
let d={}
for (let[k,v] of Object.entries(a)){
    d[k]=v
}
console.log(d)