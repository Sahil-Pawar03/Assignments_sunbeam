const express=require('express')
const db=require("../utils/db")
const {success,error}=require("../utils/apiResponse")


const router=express.Router()


router.get('/',async (req,res)=>{
    const sql="Select * from users"
    const [result]=await db.execute(sql)
    res.json(result)
})

router.get('/:userid',async (req,res)=>{
    const sql="Select * from users where user_id=?"
    const [result]=await db.execute(sql,[req.params.userid])
    res.json(result)
})

router.post('/',async (req,res)=>{
    const sql="insert into users values(?,?,?,?,?,?,?,?)"
    const {user_id,name,email,password,phone,designation,role,status}=req.body
    const [result]=await db.execute(sql,[user_id,name,email,password,phone,designation,role,status])
    if(result.affectedRows===1){
        res.json("User Saved")
    }
    else{
        res.json("User not saved")
    }
})

router.put('/:userid',async (req,res)=>{
    const sql="update users set name=?, email=?, password=?, phone=?, designation=?, role=?, status=? where user_id=?"
    const {name, email, password, phone, designation, role, status} = req.body
    const [result]=await db.execute(sql,[name, email, password, phone, designation, role, status, req.params.userid])
    if(result.affectedRows===1){
        res.json("User updated")
    }
    else{
        res.json("User not updated")
    }
})

router.patch('/:userid/newstatus/:status',async (req,res)=>{
    const sql="update users set status=? where user_id=?"
    const [result]=await db.execute(sql,[req.params.status , req.params.userid])
    if(result.affectedRows===1){
        res.json("User status updated")
    }
    else{
        res.json("User status not updated")
    }
})

router.delete('/:userid',async (req,res)=>{
    const sql='delete from users where user_id=?'
    const [result]=await db.execute(sql,[req.params.userid])
    if(result.affectedRows===1){
        res.json("User deleted")
    }
    else{
        res.json("User not deleted")
    }
})


module.exports=router