const express = require("express")
const cors = require('cors')
const dataRouter = require("./router/boards.routes")
const taskRouter = require("./router/tasks.routes")
require('dotenv').config()


const app = express()
app.use(express.json())
app.use(cors())

//router
app.use(dataRouter)
app.use(taskRouter)

app.listen(3000, () =>{
  console.log("ishladi");
  
})