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

async function getAllModules() {
    try {
        const rows = await connection.execute('select * from modules')
        return rows[0]
    } catch (err) {
        console.log("Error:", err.message)
    }
}

async function getModulesById(moduleId) {
    try {
        const sql = "select * from modules where module_id=?"
        const rows = await connection.execute(sql, [moduleId])
        return rows[0]
    } catch (err) {
        console.log("Error:", err.message)
    }
}

async function getModuleByCourseId(courseId) {
    try {
        const sql = "select * from modules where course_id=?"
        const rows = await connection.execute(sql, [courseId])
        return rows[0]
    } catch (err) {
        console.log("Error:", err.message)
    }
}
async function createModule(moduleId,courseId, moduleName, Description, planned_hours,status) {
    const sql = `INSERT INTO modules (module_id, course_id, module_name, description,planned_hours, status)
    VALUES(?, ?, ?, ?, ?, ?)`
    try {
        const result = await connection.execute(sql, [moduleId, courseId, moduleName, Description, planned_hours, status])
        return result[0]
    } catch (err) {
        console.log("Error:", err.message)
    }
}

async function updateModule(moduleId, moduleName, Description, total_hours) {
    const sql = `Update modules set module_name=?, description=?,planned_hours=? where module_id=?`
    try {
        const result = await connection.execute(sql, [ moduleName, Description ,  total_hours,moduleId])
        return result[0]
    } catch (err) {
        console.log("Error:", err.message)
    }
}

async function UpdateModuleStatus(moduleId, status) {
    const sql = "Update modules set status=? where module_id=?"
    try {
        const result = await connection.execute(sql, [status, moduleId])
        return result[0]
    } catch (err) {
        console.log("Error:", err.message)
    }
}

async function deleteModule(moduleId) {
    const sql = "Delete from modules where module_id=?"
    try {
        const result = await connection.execute(sql, [moduleId])
        return result[0]
    }
    catch (err) {
        console.log("Error:", err.message)
    }
}

async function main() {
    try {
        //  const modules = await getAllModules()
        //  console.log(modules)


        // const moduleId = 1
        // const module=await getModulesById(moduleId)
        // if(module != null){
        //     console.log("Found:", module)
        // }
        // else{
        //     console.log("Module Not Found")
        // }

        // const courseId = 1
        // const module=await getModuleByCourseId(courseId)    
        // if(module != null){
        //     console.log("Found:", module)
        // }else{
        //     console.log("Module Not Found")
        // }


        // const moduleId=5
        // const courseId = 1
        // const moduleName = "Sahil"
        // const Description = "This is a module"
        // const total_hours = 40
        // const status = "Completed"
        // const result = await createModule(moduleId, courseId, moduleName, Description, total_hours, status)
        // console.log("Module Created:", result)


        // const moduleId = 5
        // const moduleName = "Sahil-Pawar"
        // const description = "Mern Stack Developer"
        // const total_hours = 40

        // const result = await updateModule(moduleId, moduleName, description, total_hours)
        // console.log("Updated:", result.affectedRows)

        // const moduleId=5
        // const status = "pending"
        // const result = await UpdateModuleStatus(moduleId, status)
        // console.log("Updated:", result.affectedRows)

        const moduleId = 5
        const result = await deleteModule(moduleId)
        console.log("Deleted:", result.affectedRows)
    }
    catch (err) {
        console.log("Error:", err.message)
    }
}

main()