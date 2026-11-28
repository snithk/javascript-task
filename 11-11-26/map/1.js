// Note: First solve these questions using traditional loops and pure logic without array methods. Then solve them again using map().

// Square and Cube


// Convert every number into an object containing its square and cube.

// Input: [2, 3, 4, 5]

// Output: [{square:4, cube:8}, {square:9, cube:27}, {square:16, cube:64}, {square:25, cube:125}]
let a=[2,3,4,5]
let b=[]
for(let i of a){
    let d={}
   
    let sq=i**2
    let cu=i**3
    d["square"]=sq
    d["cube"]=cu
  
    b.push(d)
    d={}



}
console.log(b)
//using the map
let mapa=a.map(cv=>({ 'square': cv**2,
                'cube': cv**3}))
console.log(mapa)
