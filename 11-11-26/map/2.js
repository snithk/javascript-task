// Convert every word into uppercase and store its length.

// Input: ["javascript", "react", "python", "java"]

// Output: [{name:"JAVASCRIPT", length:10}, {name:"REACT", length:5}, {name:"PYTHON", length:6}, {name:"JAVA", length:4}]
let a=["javascript", "react", "python", "java"]
let b=[]
for(let i of a){
    let d={}
   
   
    d["name"]=i
    d["length"]=i.length
  
    b.push(d)
    d={}



}
console.log(b)
let mapa=a.map(cv=>({ 'name': cv,
                'length': cv.length}))
console.log(mapa)