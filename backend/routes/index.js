const express=require("express");
const userRouter = require("./user");
const accountRouter=require("./account")
const router=express.Router();


//Now after coming here now if there is /user then it goes to user.js and all user api requests hadled by it 
//Now after coming here now if there is /acoount then it goes to account.js and all account api requests hadled by it.

router.use("/user",userRouter)
router.use("/account",accountRouter)
module.exports=router