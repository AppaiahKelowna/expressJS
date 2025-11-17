const express = require('express')
const router = express.Router()

router.get('/', (req, res) => {
    res.send("Route User List")
})

router.get("/new", (req, res) => {
    res.send("Route -> New User List ")
})

// router.route("/:id")
// .get((req, res) => {
//     res.send(`get user id ${req.params.id}`)
// })
// .delete((req, res) => {
//     res.send(`delete user id ${req.params.id}`)
// })
// .put((req, res) => {
//     res.send(`put user id ${req.params.id}`)
// })

// const users = [{name: "AAA"}, {name: "Sally"}]
// router.param("id", (req, res, next, id) => {
//     req.user = users[id]
//     console.log(req.user)
//     next()
// });


module.exports = router