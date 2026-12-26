const express=require('express')

const db=require('../utils/db')
const { success, error } = require('../utils/apiResponse')
const router=express.Router()


router.get('/',async (req,res)=>{
    const sql="Select * from courses"
    const [result]=await db.execute(sql)
    res.json(success(result))
})

router.get('/:courseid',async (req,res)=>{
    const sql="Select * from courses where course_id=?"
    const [result]=await db.execute(sql,[req.params.courseid])
    res.json(success(result))
})

router.post('/',async (req,res)=>{
    const sql="insert into courses values(?,?,?,?,?,?,?)"
    const {course_id,course_name,description,start_date,end_date,total_planned_hours,status}=req.body
    const [result]=await db.execute(sql,[course_id,course_name,description,start_date,end_date,total_planned_hours,status])
    if(result.affectedRows===1){
        res.json(success(result))
    }
    else{
        res.json(error("Course not created"))
    }
})

router.put('/:courseid',async (req,res)=>{
    const sql="update courses set course_name=?, description=?, start_date=?, end_date=?, total_planned_hours=?, status=? where course_id=?"
    const {course_name,description,start_date,end_date,total_planned_hours,status} = req.body
    const [result]=await db.execute(sql,[course_name,description,start_date,end_date,total_planned_hours,status, req.params.courseid])
    res.json(success({count : result.affectedRows}))
})

router.patch('/:courseid/newstatus/:status',async (req,res)=>{
    const sql="update courses set status=? where course_id=?"
    const [result]=await db.execute(sql,[req.params.status , req.params.courseid])
    res.json(success({count : result.affectedRows}))
})

router.delete('/:courseid',async (req,res)=>{
    const sql='delete from courses where course_id=?'
    const [result]=await db.execute(sql,[req.params.courseid])
    res.json(success({count : result.affectedRows}))
})


module.exports=router