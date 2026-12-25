const express=require('express')

const db=require('../utils/db')
const router=express.Router()


router.get('/',async (req,res)=>{
    const sql="Select * from modules"
    const [result]=await db.execute(sql)
    res.json(result)
})

router.get('/:moduleid',async (req,res)=>{
    const sql="Select * from modules where module_id=?"
    const [result]=await db.execute(sql,[req.params.moduleid])
    res.json(result)
})

router.post('/',async (req,res)=>{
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

router.put('/:moduleid',async (req,res)=>{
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

router.patch('/:moduleid/newstatus/:status',async (req,res)=>{
    const sql="update modules set status=? where module_id=?"
    const [result]=await db.execute(sql,[req.params.status , req.params.moduleid])
    if(result.affectedRows===1){
        res.json("module status updated")
    }
    else{
        res.json("module status not updated")
    }
})

router.delete('/:moduleid',async (req,res)=>{
    const sql='delete from modules where module_id=?'
    const [result]=await db.execute(sql,[req.params.moduleid])
    if(result.affectedRows===1){
        res.json("module deleted")
    }
    else{
        res.json("module not deleted")
    }
})

module.exports=router