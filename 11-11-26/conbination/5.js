// **5. Employee Salary**

// Filter employees with experience above 2 years and increase their salary by 10%.

// Input: `[{name:"Rahul",salary:30000,experience:1}, {name:"Priya",salary:40000,experience:3}, {name:"Arjun",salary:50000,experience:5}, {name:"Sneha",salary:35000,experience:2}]`

// Output: Priya – ₹44000, Arjun – ₹55000.
let a=[{name:"Rahul",salary:30000,experience:1}, 
        {name:"Priya",salary:40000,experience:3}, 
        {name:"Arjun",salary:50000,experience:5}, 
        {name:"Sneha",salary:35000,experience:2}]
let b=a.map(cv=>{
        cv.salary=cv.salary+(cv.salary-(cv.salary*10/100))
        return cv
}).filter(cv=>(cv.experience>2)

)
console.log(b)