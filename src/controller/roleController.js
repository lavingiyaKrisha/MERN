const roleModel = require("../models/roleModel")

const createRole = async(req,res)=>{
    try{

        const savedRole = await roleModel.create(req.body)
        res.json({
            message:"Role Created Sucessfully....",
            data:savedRole
        })
    }catch(err){
        res.json({
            message:"error while Creating Role..."
        })
    }
}


const getAllRole = async (req,res)=>{
    try{

        const roles = await roleModel.find();
        res.json({
            message:"role Found..",
            data:getAllRole
        });

    }catch(err){
        res.json({
            message:"error while fetching Role..."
        });
    }
}

module.exports = {
    getAllRole,
    createRole
}