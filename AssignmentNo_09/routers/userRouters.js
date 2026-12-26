const express = require('express')
const db = require("../utils/db")
const { success, error } = require("../utils/apiResponse")


const router = express.Router()


router.get('/', async (req, res) => {
    const sql = "Select * from users"
    const [result] = await db.execute(sql)
    res.json(success(result))
})

router.get('/:userid', async (req, res) => {
    const sql = "Select * from users where user_id=?"
    const [result] = await db.execute(sql, [req.params.userid])
    res.json(success(result))
})

router.post('/', async (req, res) => {
    const sql = "insert into users values(?,?,?,?,?,?,?,?)"
    const { user_id, name, email, password, phone, designation, role, status } = req.body
    const [result] = await db.execute(sql, [user_id, name, email, password, phone, designation, role, status])
    res.json(success({ count: result.affectedRows }))
})

router.put('/:userid', async (req, res) => {
    const sql = "update users set name=?, email=?, password=?, phone=?, designation=?, role=?, status=? where user_id=?"
    const { name, email, password, phone, designation, role, status } = req.body
    const [result] = await db.execute(sql, [name, email, password, phone, designation, role, status, req.params.userid])
    res.json(success({ count: result.affectedRows }))
})

router.patch('/:userid/newstatus/:status', async (req, res) => {
    const sql = "update users set status=? where user_id=?"
    const [result] = await db.execute(sql, [req.params.status, req.params.userid])
    res.json(success({ count: result.affectedRows }))
})

router.delete('/:userid', async (req, res) => {
    const sql = 'delete from users where user_id=?'
    const [result] = await db.execute(sql, [req.params.userid])
    res.json(success({ count: result.affectedRows }))
})


module.exports = router