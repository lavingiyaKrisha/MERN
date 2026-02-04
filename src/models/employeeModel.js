const mongoos = require("mongoose");
const schema = mongoos.Schema;

const employeeModel = new schema({
    name:{
        type:String,
    },
    age:{
        type:Number,
        required:true
    },
    salary:{
        type:Number
    }
})

module.exports = mongoos.model("employees",employeeModel)