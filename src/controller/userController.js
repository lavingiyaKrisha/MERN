const userModel = require("../models/userModel");
const {mailSend} = require("../utils/MailUtils");
const bcrypt = require("bcrypt")
const cloudinaryUtills = require("../utils/CloudinaryUtills")
const getUserAll = async(req,res)=>{
    const users = await userModel.find().populate("roleId","name");
    res.json({
        message:"User API called Successfully",
        data:users
    })
}

const getUserById = async (req,res)=>{
    const userID = req.params.id;

    // const fondUser = userModel.find({_id:userID});
    const fondUser = await userModel.findById(userID);
    res.json({
        message:"user Called Successfully",
        // id:req.params.id
        data:fondUser
    })
}

const addUser = async(req,res)=>{
    console.log("file.....",req.file)
    console.log(req.body);
    try{
        const cloudinaryResponse = await cloudinaryUtills.uploadToCloudinary(req.file.path);
        console.log(cloudinaryResponse)
        const profilePicUrl = cloudinaryResponse.secure_url;
        const hashedPassword = bcrypt.hashSync(req.body.password,12)
        const savedUSer = await userModel.create({
            ...req.body,
            password:hashedPassword,
            imageUrl:profilePicUrl
        })
        res.json({
            message:"User added successfully",
            data:savedUSer
        })

    }catch(err){
        res.json({
            message:"Error while adding user",
        })
    }
    // const saveUser = await userModel.create(req.body)
    const email = req.body.email;
    console.log(email);  
    mailSend(email,"Welcome to our platform","Hi, we are excited to have you on board!");

    res.json({
        message:"User added successfully",
        data:saveUser
    })
}

const deleteUser = async(req,res)=>{
    try{
        const deleteUser = await userModel.findByIdAndDelete(req.params.id)
        console.log(deleteUser)
        if(deleteUser)
        {
            res.status(200).json({
                message:"user Deleted...."
            })
        }
        else{
            res.status(404).json({
                message:"user not found"
            })
        }
    }catch(err){
        res.status.json(500).json({
            message:"error while deleting user...."
        })
    }

}

const updateUser = async(req,res)=>{

    const updatedUser = await userModel.findByIdAndUpdate(req.params.id,req.body,{new:true})
    if(updatedUser)
    {
        res.json({
            message:"User Updated sucessfully....",
            data:updatedUser
        })
    }
    else{
        res.json({
            message:"User not Updated...."
        })
    }

}


const addNewHobby = async(req,res)=>{
    const hobby = req.body.hobby
    const id = req.params.id
    const user = await userModel.findById(id)
    console.log(hobby,id)
    if(user.hobbie.includes(hobby)){
    return res.status(400).json({ message: "Hobby already exists" });
}

    // const addHobby = await userModel.findByIdAndUpdate(id,{$push:{hobbie:hobby}},{new:true})
    const removeHobby = await userModel.findByIdAndUpdate(id,{$pull:{hobbie:hobby}},{new:true})
if(addHobby){
        res.json({
            message:"Hobby added sucessfully....",
            data:addHobby
        })
    }
    else{
         res.json({
            message:"Hobby not Updated...."
        })
    }
}

const removeeHobby = async(req,res)=>{
    const hobby = req.body.hobby;
    const id = req.params.id;
    const removeHobby = await userModel.findByIdAndUpdate(id,{$pull:{hobbie:hobby}},{new:true})
    if(removeHobby)
    {
        res.json({
            message:"Hobby Removed sucessfully....",
            data:removeHobby
        })
    }
    else{
         res.json({
            message:"Hobby not Removed...."
        })
     
    }
}

const loginUser = async(req,res)=>{
    const {email,password} = req.body;
    try{
        //email --> user found ---> password?? -->encr -->plain ---> compare -->node
        const foundUserFromEmail = await userModel.findOne({email:email})
        if(foundUserFromEmail){
            if(bcrypt.compareSync(password,foundUserFromEmail.password)){
                res.json({
                    message:"User found..login sucess...",
                    data:foundUserFromEmail
                })
            }
            else{
              res.json({
              message:"invalid credentials.."
            })
            }
        }else{
            res.json({
                message:"user not found signup first,"
            })
        }


    }catch(err){
      res.json({
      message: "error while login.",
      err: err,
    });
    }
}
module.exports = {
    getUserAll,
    getUserById,
    addUser,
    deleteUser,
    updateUser,
    addNewHobby,
    removeeHobby,
    loginUser
}

