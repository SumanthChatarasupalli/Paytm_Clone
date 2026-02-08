const jwt=require("jsonwebtoken");
const JWT_SECRET=process.env.JWT_SECRET;
const authMiddleWare=(req,res,next)=>{
    const authHeader=req.headers.authorization;

    if(!authHeader || !authHeader.startsWith('Bearer ')){
        return res.status(400).json("No JWT")
    }

    const token=authHeader.split(' ')[1];

    try{
        const decode=jwt.verify(token,JWT_SECRET);
        if(!decode.userId){
            return res.status(401).json({msg:"Invalid token: please sign in again"});
        }
        req.userId=decode.userId;
        next();
    }
    catch(err){
        return res.status(401).json({msg:"Invalid or expired token: please sign in again"});
    }
};

module.exports={
    authMiddleWare
};