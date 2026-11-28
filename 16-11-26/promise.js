let myprom=new Promise((resolve,reject)=>{
    let a=11
    if(a>10){
        resolve(a)
        
    }
    else{
        reject("not greater the a")
    }
}
)
myprom
.then((res)=>{
    return res *2

})
.then((res)=>{
    return res*5
})
.then (res=>{
    return res/10
})
.then (res=>{
    console.log(res)
})
.catch((error)=>{
    console.log(error)
})
