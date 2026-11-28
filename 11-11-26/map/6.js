// Character Increment


// Increment every character by one alphabet position.

// Input: ["abc", "hero"]

// Output: ["bcd", "ifsp"]
let alpha= ["abc", "hero"]
let d=[]
for(let i of alpha){
    let b=""
    for(let j of i){
        let d=j.charCodeAt(0)+1
        b+=(String.fromCharCode(d))

    }
    d.push(b)

}
console.log(d)

//using the map using traditional loop
let mapa=alpha.map(cv=>{
    let b=""
    for(let j of cv){
        let d=j.charCodeAt(0)+1
        b+=(String.fromCharCode(d))

    }
   
    return b

})
console.log(mapa)
//using the map with out traditional loop
let mapt=alpha.map(cv=>
    cv.split("").map(ch=>{
        return String.fromCharCode(ch.charCodeAt(0)+1)
        
    }).join("")
)

console.log(mapt)


