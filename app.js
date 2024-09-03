const express=require("express")
const app=express()
require('./model/index')

app.listen(3000,()=>{
    console.log ("NodeJs project has been Started!")
})