const student = [
    {
        id: 1,
        name: "Rahul Patil",
        email: "rahul@gmail.com",
        course: "MERN Stack",
        marks: 85,
        city: "Pune",
        isActive: true,
    },
    {
        id: 2,
        name: "Priya Sharma",
        email: "priya@gmail.com",
        course: "Java",
        marks: 92,
        city: "Mumbai",
        isActive: true,
    },
    {
        id: 3,
        name: "Amit Deshmukh",
        email: "amit@gmail.com",
        course: "Python", 
        marks: 68,
        city: "Pune",
        isActive: false,
    },
    {
        id: 4,
        name: "Sneha Joshi",
        email: "sneha@gmail.com",
        course: "MERN Stack",
        marks: 75,
        city: "Nashik",
        isActive: true,
    },
    {
        id: 5,
        name: "Rohan Shinde",
        email: "rohan@gmail.com",
        course: "Java",
        marks: 55,
        city: "Mumbai",
        isActive: true,
    },
    {
        id: 6,
        name: "Neha Pawar",
        email: "neha@gmail.com",
        course: "Python",
        marks: 88,
        city: "Pune",
        isActive: true,
    }
];


//Q1. Display all student records.
console.log(student)

//Q2. Display only the name, email and course of each student using the map() method.
let res=student.map((students)=>{
    return{
        name:students.name,
        email:students.email,
        course:students.course
    }
})

console.log(res)

//Q3. Display all students enrolled in the MERN Stack course using the filter() method

let res1=student.filter((students)=>students.course==="MERN Stack")
console.log(res1)

//Q4. Display all students who have scored more than 75 marks using the filter() method.

let res2=student.filter((e)=>e.marks >= 75)
console.log(res2)

//Q5. Find the student whose ID is 3 using the find() method.

let res3=student.find((e)=>e.id==3)
console.log(res3)

//Q6. Sort students by their marks in descending order using the sort() method.

let res4=student.sort((a,b)=>b.marks-a.marks)
console.log(res4)

//Q7. Display the names of all students in uppercase using the map() method.
let res5=student.map((e)=>e.name.toUpperCase())
console.log(res5)