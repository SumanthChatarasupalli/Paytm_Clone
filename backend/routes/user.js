const express=require("express")
const {z, regex}=require("zod");
const { User,Account} = require("../db");
const jwt=require("jsonwebtoken");
const router=express.Router();
const JWT_SECRET=process.env.JWT_SECRET;
const {authMiddleWare}=require("../middleware")

router.post("/signup",async (req,res)=>{

    const schema=z.object({
    username:z.string().email(),
    password:z.string(),
    firstName:z.string(),
    lastName:z.string()
})
    const body=req.body;

    const response=await schema.safeParse(body);

    if(!response.success){
          return res.status(404).json({ message: "Wrong Inputs"});  
    }

    const resp2=await User.findOne({username:body.username});

    if(resp2) res.json({msg:"Already present"})

    const user=await User.create(body);
    const USERID=user._id;
    Account.create({
        userId:USERID,
        balance:1+Math.random()*1000
    })
    const token=jwt.sign({username:body.username,userId:USERID},JWT_SECRET);
    if(user){
        return res.status(200).json({message:"User added with some balance",token:token});
    }
    else return res.status(400).json({message:"Problem occurred in adding"})
});

router.post("/sign-in",async (req,res)=>{
    
    const schema=z.object({
        username:z.string().email(),
        password:z.string()
    })

    const body=req.body;

    const response=await schema.safeParse(body);

    if(!response.success){
       return res.status(400).json({message:"Wrong Input Types given"})
    }

    const found=await User.findOne({username:req.body.username,password:req.body.password});

    if(found){
        const token =jwt.sign({username:found.username,userId:found._id},JWT_SECRET);
        return res.status(200).json({"token":token})
    }
    else{
        return res.status(400).json({msg:"Invalid Credentials"})
    }
})

router.get("/bulk",async (req,res)=>{
    const filter=req.query.filter || "" ;
    try{
    const users=await User.find({
       $or:[
        {firstName:{$regex:filter}},
        {lastName:{$regex:filter}}
       ]
    });
    return res.status(200).json({
        Users:(users.map(user=>({
            username:user.username,
            firstName:user.firstName,
            lastName:user.lastName,
            _id:user._id
        })))
    })
}
    catch(err){
        res.status(400).json(err);
    }
})

router.get("/all",async (req,res)=>{
    const ans=await User.find();

    return res.status(200).json({
        users:(ans.map((user=>({
            username:user.username,
            firstName:user.firstName,
            lastName:user.lastName,
            _id:user._id
        }))))
    })
})

router.get("/hello",(req,res)=>{
    return res.status(200).json({message:"Hello"})
})

router.put("/updatedetails",authMiddleWare,async (req,res)=>{
    const zschema=z.object({
        username:z.string().optional(),
        firstName:z.string().optional(),
        lastName:z.string().optional()
    })
    
    const updates={};
    const body=req.body;
    
    if(body.firstName) updates.firstName=body.firstName;
    if(body.lastName) updates.lastName=body.lastName;

    const msg=zschema.safeParse(body);

    if(!msg.success){
        return res.status(400).json({msg:"Parsing error"})
    }

    await User.updateOne( {id:req.UserId},{$set:updates})
    res.status(200).json({msg:"Success"})

})
module.exports=router;

