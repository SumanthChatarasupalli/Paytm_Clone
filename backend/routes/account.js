const express=require("express");
const { authMiddleWare } = require("../middleware");
const { User, Account } = require("../db");
const { default: mongoose } = require("mongoose");
const router=express.Router();

router.get("/balance",authMiddleWare,async(req,res)=>{
    const id=req.userId;

    // return res.status(400).json
    // ({"id is":id})
    const users=await Account.findOne({userId:id});

    return res.status(200).json
    ({"Balance is":users.balance})
})

router.post("/transfer",authMiddleWare,async (req,res)=>{

    const session=await mongoose.startSession();

    session.startTransaction();
    const{to,amount}=req.body;

    const id=req.userId;
    
    const user= await Account.findOne({
        userId:id
    }).session(session)

   if(!user){
    await session.abortTransaction();
    return res.status(400).json({msg:"Asalu evadra nv account ee ledu"})
   }

    if(user.balance < amount){
        await session.abortTransaction();
        return res.status(400).json({msg:"Undara niku asalu ...ela pampistav ra dabbulu nv ni deggara lekunda 🤡 "})
    }
    const toAccount=await Account.findOne({userId:to}).session(session);

    // res.status(200).json({toAccount})

    if(!toAccount){
       await session.abortTransaction();
       return res.status(400).json({msg:"Evadu ledu atu side dabbulu tiskodaniki leda ivvadaniki...."})
    }

    await Account.updateOne({userId:id},{$inc:{balance:-amount}}).session(session);

    await Account.updateOne({userId:to},{$inc:{balance:amount}}).session(session);

    await session.commitTransaction();
    return res.status(200).json({msg:"Dabbulu vellipoyay 🫡"})

})
module.exports=router