const express=require('express')

const db=require('../utils/db')
const { success, error } = require('../utils/apiResponse')
const router=express.Router()


router.get('/',async (req,res)=>{
    const sql="Select * from modules"
    const [result]=await db.execute(sql)
    res.json(success(result))
})

router.get('/:moduleid',async (req,res)=>{
    const sql="Select * from modules where module_id=?"
    const [result]=await db.execute(sql,[req.params.moduleid])
    res.json(success(result))
})

router.post('/',async (req,res)=>{
    const sql="insert into modules values(?,?,?,?,?,?)"
    const {module_id,course_id,module_name,description,planned_hours,status}=req.body
    const [result]=await db.execute(sql,[module_id,course_id,module_name,description,planned_hours,status])
    res.json(success({count:result.affectedRows}))
})

router.put('/:moduleid',async (req,res)=>{
    const sql=`update modules set course_id=?, module_name=?, description=?, planned_hours=?, status=? where module_id=?`
    const {course_id, module_name, description, planned_hours,status} = req.body
    const [result]=await db.execute(sql,[course_id, module_name, description, planned_hours,status ,req.params.moduleid])
    res.json(success({count:result.affectedRows}))
})

router.patch('/:moduleid/newstatus/:status',async (req,res)=>{
    const sql="update modules set status=? where module_id=?"
    const [result]=await db.execute(sql,[req.params.status , req.params.moduleid])
    res.json(success({count:result.affectedRows}))
})

router.delete('/:moduleid',async (req,res)=>{
    const sql='delete from modules where module_id=?'
    const [result]=await db.execute(sql,[req.params.moduleid])
    res.json(success({count:result.affectedRows}))
})

module.exports=router