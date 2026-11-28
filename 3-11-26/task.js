let name1=function(callback){
        console.log("i am in higher order function")
        let name="ravi"
        callback(name)
}
name1(function (name){
    console.log(`my name is ${name}`)
    
})
let a=(callback)=>{
    console.log("i am in higher order function")
    let course="python"
    callback(course)
}
a((course)=>console.log("i am  learing ",course))
//nested function
// function test1(){
//     console.log("i am in test1")
//     function test2(){
//          console.log("i am in test2")
//     }
//     return test2
// }
// a=test1()
// a()
//consised from of nested function
function test1(){
    console.log("i am in test1")
    return function test2(){
         console.log("i am in test2")
    }
    
}
a=test1()
a()
// using the anomonous function

let b=function (){
    console.log("i am in test1")
    return function t(){
         console.log("i am in test2")
    }
    
}
a=b()
a()
//using arrow functions
let c=()=>{
    console.log("i am in arrow1 high order function")
    return ()=>{
         console.log("i am in call back function")
    }
}
d=c()
d()