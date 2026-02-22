const express = require('express')
const router = express.Router()

const { register,login,cerrentUser } = require('../controllers/auth')
const { authCheck, adminCheck } = require("../middlewares/authCheck")

router.post('/register',register)
router.post('/login',login)
router.post('/cerrent-user',authCheck,cerrentUser)
router.post('/cerrent-admin',authCheck,adminCheck,cerrentUser)



module.exports = router 