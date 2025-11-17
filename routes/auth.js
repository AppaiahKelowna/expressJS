var {expressjwt: jwt} = require("express-jwt")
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

router.get("/protected",jwtMiddleware, (req, res) => {
    if (req.query && req.query.token) {
            res.send("Token validation is successful")
            return res.query.token
        }
        console.log("invalid Token")
        return res.sendStatus(401)
})

// JWT Middleware
function jwtMiddleware(req, res, next) {
    jwt({
    secret: "shhhhhhhared-secret", 
    algorithms: ["HS256"],
    audience: "",
    issuer: "",
    getToken: function fromHeaderOrQuerystring(req) {
        if(
            !(req.query.name == "admin1" && req.query.password == "pass1") || 
            !(req.query.name == "admin2" && req.query.password == "pass2")
        ) {
            console.log("invalid credential")
            return res.sendStatus(401)
        }
    }})
    next()
}

module.exports = router