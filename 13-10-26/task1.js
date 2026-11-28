let innomatics = {
    courses: {
        course1: {
            Name: "Python Full Stack",
            syllabus: {
                topic1: "HTML",
                topic2: "CSS",
                topic3: "JavaScript",
                topic4: "Python",
                topic5: "MySQL"
            }
        },

        course2: {
            Name: "Java Full Stack",
            syllabus: {
                topic1: "HTML",
                topic2: "JavaScript",
                topic3: "Core Java",
                topic5: "Advanced Java",
                topic6: "MySQL",
                topic7: "Spring Boot"
            }
        },

        course3: {
            Name: "Data Science",
            syllabus: {
                topic1: "Python",
                topic2: "NumPy",
                topic3: "Pandas",
                topic4: "Statistics",
                topic5: "Data Visualization",
                topic6: "Machine Learning"
            }
        },

        course4: {
            Name: "Machine Learning",
            syllabus: {
                topic1: "Python",
                topic2: "NumPy",
                topic3: "Pandas",
                topic4: "Statistics",
                topic5: "Supervised Learning",
                topic6: "Unsupervised Learning",
                topic7: "Model Evaluation"
            }
        }
    },

    branches: {
        Hyderabad: {
            branch1: {
                Name: "Kukatpally",
                location: "Kukatpally, Hyderabad"
            },
            branch2: {
                Name: "Ameerpet",
                location: "Ameerpet, Hyderabad"
            },
            branch3: {
                Name: "Madhapur",
                location: "Madhapur, Hyderabad"
            },
            branch4: {
                Name: "Gachibowli",
                location: "Gachibowli, Hyderabad"
            }
        },

        Bangalore: {
            branch1: {
                Name: "Marathahalli",
                location: "Marathahalli, Bangalore"
            },
            branch2: {
                Name: "BTM Layout",
                location: "BTM Layout, Bangalore"
            }
        },

        Pune: {
            branch1: {
                Name: "Hinjewadi",
                location: "Hinjewadi, Pune"
            }
        }
    }
};

//brefor adding the value in the object

console.log("before adding the values",innomatics.courses)
let course={
    Name: "Gnerative AI",
            syllabus: {
                topic1: "Python",
                topic2: "NumPy",
                topic3: "Pandas",
                topic4: "Bulid Ai Agents"
    
            }
}

innomatics.courses.course5=course
//after the adding the value
console.log("after adding the values")
console.log(innomatics.courses)
//add topic: Inside course1.syllabus, course2.syllabus, etc.
innomatics.courses.course1.syllabus.topic6="Django"




//Delte the values from the course
console.log("Delte the course4 from the object courses")
delete innomatics.courses.course4
console.log(innomatics.courses)
//deleting the branches Bangalore
console.log("delete the branch Bangalore")
delete innomatics.branches.Bangalore
console.log(innomatics.branches)
//updaing the values in branch location

console.log(innomatics.branches.Hyderabad.branch1.Name)
console.log("updating the branch location")
innomatics.branches.Hyderabad.branch1.Name="Jntu"
console.log(innomatics.branches.Hyderabad.branch1.Name)

