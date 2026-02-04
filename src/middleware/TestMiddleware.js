const validateMiddleware = async(req,res,next)=>{
    const token = req.headers.token;

    if(token)
    {
        next()
    }else{
        res.json({
            message:"no token..."
        })
    }
}

module.exports={
    validateMiddleware
}