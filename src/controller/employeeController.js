const employeeModel = require("../models/employeeModel");

const addEmployee = async(req,res)=>{
    console.log(req.body);
    const saveEmployee = await employeeModel.create(req.body)
    res.json({
        message:"Employee added successfully",
        data:saveEmployee
    })
}



module.exports = {
    addEmployee
}