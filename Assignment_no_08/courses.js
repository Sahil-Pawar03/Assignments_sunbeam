const express=require('express')
const dotenv=require('dotenv')
dotenv.config()

const db=require('./db')
const app=express()
app.use(express.json())


app.get('/courses',async (req,res)=>{
    const sql="Select * from courses"
    const [result]=await db.execute(sql)
    res.json(result)
})

app.get('/courses/:courseid',async (req,res)=>{
    const sql="Select * from courses where course_id=?"
    const [result]=await db.execute(sql,[req.params.courseid])
    res.json(result)
})

app.post('/courses',async (req,res)=>{
    const sql="insert into courses values(?,?,?,?,?,?,?)"
    const {course_id,course_name,description,start_date,end_date,total_planned_hours,status}=req.body
    const [result]=await db.execute(sql,[course_id,course_name,description,start_date,end_date,total_planned_hours,status])
    if(result.affectedRows===1){
        res.json("course Saved")
    }
    else{
        res.json("course not saved")
    }
})

app.put('/courses/:courseid',async (req,res)=>{
    const sql="update courses set course_name=?, description=?, start_date=?, end_date=?, total_planned_hours=?, status=? where course_id=?"
    const {course_name,description,start_date,end_date,total_planned_hours,status} = req.body
    const [result]=await db.execute(sql,[course_name,description,start_date,end_date,total_planned_hours,status, req.params.courseid])
    if(result.affectedRows===1){
        res.json("course updated")
    }
    else{
        res.json("course not updated")
    }
})

app.patch('/courses/:courseid/newstatus/:status',async (req,res)=>{
    const sql="update courses set status=? where course_id=?"
    const [result]=await db.execute(sql,[req.params.status , req.params.courseid])
    if(result.affectedRows===1){
        res.json("course status updated")
    }
    else{
        res.json("course status not updated")
    }
})

app.delete('/courses/:courseid',async (req,res)=>{
    const sql='delete from courses where course_id=?'
    const [result]=await db.execute(sql,[req.params.courseid])
    if(result.affectedRows===1){
        res.json("course deleted")
    }
    else{
        res.json("course not deleted")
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