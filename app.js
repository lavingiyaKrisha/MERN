// const user = require('./user')
// console.log(user)
// console.log(user.userName)
// console.log(user.userAge)
// console.log(user.greetUSer())
// console.log(user.greetUser2("Shyam"))

// const {empName,empAge} = require('./employee')
// console.log(empName)
// console.log(empAge)

// //api creation
// app.get("/test",(req,res)=>{
//     console.log("API is called")
//     res.send("API is called")
// })

// app.get("/user",(req,res)=>{
//     const user = {
//         name:"Ram",age:24,city:"ahm"
//     }
//     res.json({message:"User API called Successfully",data:user})
// })

// var users = [
//     {id:101,name:"arjun",age:25},
//     {id:2,name:"krishna",age:23},
//     {id:34,name:"bhima",age:27}
// ]
// app.get("/users",(req,res)=>{
//     res.json(users)
// })


// app.get("/user/:id",(req,res)=>{
//     console.log(req.params)
//     console.log(req.params.id)

//     var userFound = users.find((user)=>user.id == req.params.id)
//     if(userFound != undefined){
//         res.json({message:"User Found",data:userFound})
//     }
//     else{
//         res.json({message:"User Not Found",data:null})
//     }
// })


// var employees = [
//     {id:1,name:"raj",salary:20000},
//     {id:2,name:"simran",salary:25000},
//     {id:3,name:"meena",salary:30000},
//     {id:4,name:"seema",salary:28000},
//     {id:5,name:"geeta",salary:32000}    
// ]

// app.get("/employees/:salary",(req,res)=>{
//     console.log(req.params)
//     console.log(req.params.salary)

//     // var salaryFound = employees.find((employees)=>employees.salary < req.params.salary)
//     var salaryFilter = employees.filter((employees)=>employees.salary <= req.params.salary)
//     if(salaryFilter && salaryFilter.length > 0){
//         res.json({message:"Employee Found",data:salaryFilter})
//     }
//     else{
//         res.json({message:"Employee Not Found",data:null})
//     }
//     res.json(employees)


// })

//server creation
const express = require('express')
const app = express()
const mongoose = require("mongoose")
const PORT = 3000
app.use(express.json())
app.listen(PORT,()=>{
    console.log(`Server is running on port ${PORT}`)
})

const userRoutes = require("./src/routes/userRoutes")
app.use(userRoutes)

const employeeRoutes = require("./src/routes/employeeRoutes")
app.use(employeeRoutes)

const roleRoutes = require("./src/routes/roleRoutes")
app.use("/role",roleRoutes)

const uploadRoutes = require("./src/routes/UploadRoutes")
app.use("/upload",uploadRoutes)
mongoose.connect("mongodb://127.0.0.1:27017/club_3_1_node").then((data)=>{
    console.log("Mongodb connected successfully")
})

