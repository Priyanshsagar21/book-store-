const express = require('express')
const mongoose = require('mongoose')
const path = require('path')
const bookRoutes = require('./routes/bookRoutes')
const app = express()

mongoose.connect('mongodb://127.0.0.1:27017/bookstore')

app.set('view engine','ejs')
app.set('views',path.join(__dirname,'views'))
app.use(express.urlencoded({extended:true}))
app.use(express.static(path.join(__dirname,'public')))

app.use('/',bookRoutes)

app.listen(3000,()=>console.log("Server running on port 3000"))
