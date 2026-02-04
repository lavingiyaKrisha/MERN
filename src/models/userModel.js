const mongoose = require("mongoose")
const Schema = mongoose.Schema;
const userModel = new Schema({

    name:{
        type:String,
    },
   age:{
        type:String,
        required:true
   },
   satus:{
        type:String,
        default:true
   },
   hobbie:[
     {
          type:String
     }
   ],
   bloodGroup:{
     type:String,
     enum:["A+","A-","B+","B-"]
   },
   email:{
        type:String,
        unique:true,
    },
    password:{
        type:String
    },
    roleId:{
        type:Schema.Types.ObjectId,
        ref:"roles"
    },
    imageUrl:{
        type:String,
    }

})

//mongoose.model("collectionName[table name]",userModel)
//db.users.find
//userMode.find

// mongoose.model("users",userModel)
// module.exports = userModel

//-->single line

module.exports = mongoose.model("users",userModel)