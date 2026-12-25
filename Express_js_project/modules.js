const express=require('express')
const dotenv=require('dotenv')
dotenv.config()

const db=require('./db')
const app=express()
app.use(express.json())


app.get('/modules',async (req,res)=>{
    const sql="Select * from modules"
    const [result]=await db.execute(sql)
    res.json(result)
})

app.get('/modules/:moduleid',async (req,res)=>{
    const sql="Select * from modules where module_id=?"
    const [result]=await db.execute(sql,[req.params.moduleid])
    res.json(result)
})

app.post('/modules',async (req,res)=>{
    const sql="insert into modules values(?,?,?,?,?,?)"
    const {module_id,course_id,module_name,description,planned_hours,status}=req.body
    const [result]=await db.execute(sql,[module_id,course_id,module_name,description,planned_hours,status])
    if(result.affectedRows===1){
        res.json("module Saved")
    }
    else{
        res.json("module not saved")
    }
})

app.put('/modules/:moduleid',async (req,res)=>{
    const sql=`update modules set course_id=?, module_name=?, description=?, planned_hours=?, status=? where module_id=?`
    const {course_id, module_name, description, planned_hours,status} = req.body
    const [result]=await db.execute(sql,[course_id, module_name, description, planned_hours,status ,req.params.moduleid])
    if(result.affectedRows===1){
        res.json("module updated")
    }
    else{
        res.json("module not updated")
    }
})

app.patch('/modules/:moduleid/newstatus/:status',async (req,res)=>{
    const sql="update modules set status=? where module_id=?"
    const [result]=await db.execute(sql,[req.params.status , req.params.moduleid])
    if(result.affectedRows===1){
        res.json("module status updated")
    }
    else{
        res.json("module status not updated")
    }
})

app.delete('/modules/:moduleid',async (req,res)=>{
    const sql='delete from modules where module_id=?'
    const [result]=await db.execute(sql,[req.params.moduleid])
    if(result.affectedRows===1){
        res.json("module deleted")
    }
    else{
        res.json("module not deleted")
    }
})
app.listen(process.env.PORT,(err)=>{
    if(!err){
        console.log(`Connected to ${process.env.PORT}`)
    }
    else{
        console.log("Failed to connect :",err.message)
    }
})