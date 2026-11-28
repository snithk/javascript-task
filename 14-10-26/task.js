let Animal={
    type:"dog",
    color:"Brown"
}
let movement={
    run:()=>{
        return "The dog is running"   
    }

}
let sound={
    bark:()=>{
        return "The dog is barking"
    }
}
Animal.__proto__=movement
movement.__proto__=sound
console.log(Animal.type)
console.log(Animal.color)
console.log(Animal.run())
console.log(Animal.bark())

let employee={
    name:"ravi",
    salary:3000,
    
    
}
let work={
    showWork:()=>{
        
        return (`I am working in the IT department`)


    }

}
let skills={
    showSkills:function(){
       
    return (`I know the javascript`)
    }
}
employee.__proto__=skills
skills.__proto__=work
console.log(skills.showSkills())
console.log(work.showWork())
console.log(employee.showSkills())
console.log(employee.showWork())

let vehicle = {
    brand: "Toyota",
    color: "White"
};

let car = {
    start: function() {
        return "The car is starting";
    }
};

let features = {
    music: function() {
        return "Music system is available";
    }
};

vehicle.__proto__ = car;
car.__proto__ = features;
console.log(vehicle.brand);
console.log(vehicle.color);
console.log(vehicle.start());
console.log(vehicle.music());
