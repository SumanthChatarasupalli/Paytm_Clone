const mongoose=require("mongoose");
mongoose.connect(process.env.MONGODB_URI)

const userSchema=new mongoose.Schema({
    username:{
        type:String,
        required:true,
        maxLength:30,
        unique:true,
        lowercase:true,
        minLength:3,
        trim:true
    },
    password:{
        type:String,
        required:true,
        minLength:5
    },
    firstName:{
        type:String,
        required:true,
        maxLength:50,
        trim:true
    },
    lastName:{
        type:String,
        required:true,
        maxLength:50,
        trim:true
    }
})

const User=mongoose.model("User",userSchema);


const accountSchema=new mongoose.Schema({
userId:{
    type:mongoose.Schema.Types.ObjectId,
    ref:"User",
    required:true
},
balance:{
    type:Number
}
})

const Account=mongoose.model("account",accountSchema);

module.exports={
    User,
    Account
}