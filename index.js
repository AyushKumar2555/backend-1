require('dotenv').config()
const express = require('express')
const app = express()

app.get('/', (req, res) => {
    res.send('Hello World!')
})

app.get('/twitter', (req, res) => {
    res.send("ayush kumar")
})

app.get('/login', (req, res) => {
    res.send("<h1>pls login here</h1>")
})

app.get('/youtube', (req, res) => {
    res.send("<h2>Chai and backend</h2>")
})

app.listen(process.env.PORT, () => {
    console.log(`Example app listening on port ${process.env.PORT}`)
})