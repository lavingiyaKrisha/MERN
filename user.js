console.log("User Loaded.....")

userName = "Ram"
userAge = 24

function greetUSer()
{
    console.log("Hello User")
}

function greetUser2(name){
    console.log("hello "+name)
}

module.exports = {userName,userAge,greetUSer,greetUser2}