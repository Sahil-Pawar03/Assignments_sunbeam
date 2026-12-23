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

async function getAllusers() {
    try {
        const rows = await connection.execute('select * from users')
        return rows[0]
    } catch (err) {
        console.log("Error:", err.message)
    }
}

async function getUserById(userId) {
    try {
        const sql = "select * from users where user_id=?"
        const rows = await connection.execute(sql, [userId])
        return rows[0]
    } catch (err) {
        console.log("Error:", err.message)
    }
}

async function getUserByEmail(email) {
    try {
        const sql = "select * from users where email=?"
        const rows = await connection.execute(sql, [email])
        return rows[0]
    } catch (err) {
        console.log("Error:", err.message)
    }
}

async function createUser(userId, name, email, password, phone, designation, role, status) {
    const sql = `INSERT INTO users (user_id, name, email, password, phone, designation, role, status)
    VALUES(?, ?, ?, ?, ?, ?, ?, ?)`
    try {
        const result = await connection.execute(sql, [userId, name, email, password, phone, designation, role, status])
        return result[0]
    } catch (err) {
        console.log("Error:", err.message)
    }
}

async function updateUser(userId, name, phone, designation) {
    const sql = `Update users set name=?, phone=?, designation=? where user_id=?`
    try {
        const result = await connection.execute(sql, [name, phone, designation, userId])
        return result[0]
    } catch (err) {
        console.log("Error:", err.message)
    }
}

async function UpdateUserStatus(userId, status) {
    const sql = "Update users set status=? where user_id=?"
    try {
        const result = await connection.execute(sql, [status, userId])
        return result[0]
    } catch (err) {
        console.log("Error:", err.message)
    }
}

async function deleteUser(userId) {
    const sql = "Delete from users where user_id=?"
    try {
        const result = await connection.execute(sql, [userId])
        return result[0]
    }
    catch (err) {
        console.log("Error:", err.message)
    }
}

async function main() {
    try {
        // const users = await getAllusers()
        // console.log(users)


        // const userId = 1
        // const user=await getUserById(userId)
        // if(user != null){
        //     console.log("Found:", user)
        // }
        // else{
        //     console.log("User Not Found")
        // }



        // const email="Sahil@gmail.com"
        // const user = await getUserByEmail(email)
        // if(user!=null){
        //     console.log("Found:", user)
        // }
        // else{
        //     console.log("User Not Found")
        // }



        // const userId=5
        // const name = "Sahil"
        // const email = "Sahil123@gmail.com"
        // const password = "123456"   
        // const phone = "1234567890"
        // const designation = "Developer"
        // const role = "Admin"
        // const status = "Active"

        // const result = await createUser(userId, name, email, password, phone, designation, role, status)
        // console.log("User Created:", result)


        // const userId = 5
        // const name = "Sahil"
        // const phone = "1234567890"
        // const designation = "HR"

        // const result = await updateUser(userId, name, phone, designation)
        // console.log("Updated:", result.affectedRows)

        // const userId=5
        // const status = "Inactive"
        // const result = await UpdateUserStatus(userId, status)
        // console.log("Updated:", result.affectedRows)

        const userId = 5
        const result = await deleteUser(userId) 
        console.log("Deleted:", result.affectedRows)
    }
    catch (err) {
        console.log("Error:", err.message)
    }
}

main()