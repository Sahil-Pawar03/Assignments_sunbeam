const mysql = require('mysql2/promise')
const dotenv = require('dotenv')

dotenv.config()

const connection = mysql.createPool({
    host: process.env.Db_host,
    port: process.env.Db_port,
    user: process.env.Db_username,
    password: process.env.Db_password,
    database: process.env.Db_database
})

async function getAllCourses() {
    try {
        const rows = await connection.execute('select * from courses')
        return rows[0]
    } catch (err) {
        console.log("Error:", err.message)
    }
}

async function getCoursesById(courseId) {
    try {
        const sql = "select * from courses where course_id=?"
        const rows = await connection.execute(sql, [courseId])
        return rows[0]
    } catch (err) {
        console.log("Error:", err.message)
    }
}


async function createCourse(courseId, courseName, Description , start_date, end_date,  total_hours, status) {
    const sql = `INSERT INTO courses (course_id, course_name, description, start_date, end_date, total_planned_hours, status)
    VALUES(?, ?, ?, ?, ?, ?, ?)`
    try {
        const result = await connection.execute(sql, [courseId, courseName, Description, start_date, end_date, total_hours, status])
        return result[0]
    } catch (err) {
        console.log("Error:", err.message)
    }
}

async function updateCourse(courseId, courseName, Description , start_date, end_date,  total_hours) {
    const sql = `Update courses set course_name=?, description=?, start_date=?,end_date=? ,total_planned_hours=? where course_id=?`
    try {
        const result = await connection.execute(sql, [ courseName, Description , start_date, end_date,  total_hours,courseId])
        return result[0]
    } catch (err) {
        console.log("Error:", err.message)
    }
}

async function UpdateCourseStatus(courseId, status) {
    const sql = "Update courses set status=? where course_id=?"
    try {
        const result = await connection.execute(sql, [status, courseId])
        return result[0]
    } catch (err) {
        console.log("Error:", err.message)
    }
}

async function deleteCourse(courseId) {
    const sql = "Delete from courses where course_id=?"
    try {
        const result = await connection.execute(sql, [courseId])
        return result[0]
    }
    catch (err) {
        console.log("Error:", err.message)
    }
}

async function main() {
    try {
        //  const courses = await getAllCourses()
        //  console.log(courses)


        // const courseId = 1
        // const course=await getCoursesById(courseId)
        // if(course != null){
        //     console.log("Found:", course)
        // }
        // else{
        //     console.log("Course Not Found")
        // }

        // const courseId=5
        // const courseName = "Sahil"
        // const Description = "This is a course"
        // const start_date = "2024-06-01"
        // const end_date = "2024-06-30"
        // const total_hours = 40
        // const status = "Active"

        // const result = await createCourse(courseId, courseName, Description, start_date, end_date, total_hours, status)
        // console.log("Course Created:", result)


        // const courseId = 5
        // const courseName = "Sahil-Pawar"
        // const description = "Mern Stack Developer"
        // const start_date = "2024-06-01"
        // const end_date = "2024-06-30"
        // const total_hours = 40

        // const result = await updateCourse(courseId, courseName, description, start_date, end_date, total_hours)
        // console.log("Updated:", result.affectedRows)

        // const courseId=5
        // const status = "Inactive"
        // const result = await UpdateCourseStatus(courseId, status)
        // console.log("Updated:", result.affectedRows)

        const courseId = 5
        const result = await deleteCourse(courseId)
        console.log("Deleted:", result.affectedRows)
    }
    catch (err) {
        console.log("Error:", err.message)
    }
}

main()