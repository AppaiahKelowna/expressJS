const express = require('express')
const router = express.Router()

router.get('/', (req, res) => {
    res.send("This is Authentication")
})

router.get('/signup', (req, res) => {
    res.send("this is the Authentication Sign UP")
})

router.get('/login', (req, res) => {
    res.send("this is the Authentication Login")
})

router.get('/info', (req, res) => {
    res.send("auth information")
})

module.exports = router