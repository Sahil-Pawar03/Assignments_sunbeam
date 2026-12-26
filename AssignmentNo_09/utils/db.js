const mysql=require("mysql2/promise")
const dotenv=require("dotenv")

dotenv.config()

const db=mysql.createPool({
    host:process.env.Db_host,
    port:process.env.Db_port,
    password:process.env.Db_password,
    user:process.env.Db_username,
    database:process.env.Db_database,
    connctionLimit:10,
    waitForConnections:true,
    allowPublicKeyRetrieval:true
})

module.exports=db