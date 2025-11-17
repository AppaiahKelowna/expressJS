const userRouter = require("./routes/users")
const userAuth = require("./routes/auth")

const express = require('express')
const app = express()

app.set('view engine','ejs')

app.use(express.static("public"))

app.use('/users', userRouter)
app.use('/auth', userAuth)


app.listen(3000)