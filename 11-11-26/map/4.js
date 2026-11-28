// Update Student Results


// Add a result property. Marks 40 or above = "Pass", otherwise "Fail".

// Input: [{name:"Rahul", marks:85}, {name:"Priya", marks:32}, {name:"Arjun", marks:65}]

// Output: [{name:"Rahul", marks:85, result:"Pass"}, {name:"Priya", marks:32, result:"Fail"}, {name:"Arjun", marks:65, result:"Pass"}]
let details= [{name:"Rahul", marks:85}, {name:"Priya", marks:32}, {name:"Arjun", marks:65}]
// for (let i of details){
//    if (i.marks>=40){
//     i["result"]="Pass"
//    }
//    else{
//     i["result"]="Fail"
//    }
// }
// console.log(details)
//using the map
let mapd=details.map(cv=>{
     if (cv.marks>=40){
        cv["result"]="Pass"
   }
   else{
    cv["result"]="Fail"
   }
   return cv
})
console.log(mapd)