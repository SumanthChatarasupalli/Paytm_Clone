import Heading from "../components/Heading"
import Input from "../components/Input"
import SubHeading from "../components/SubHeading"
import { Button } from "../components/Button"
import BottomWarning from "../components/BottomWarning"
import axios from "axios"
import { Navigate, useNavigate } from "react-router-dom"
import { useState } from "react"

const SignInClickfn=()=>{
    console.log("SignIn button is clicked")
}
const SignIn=()=>{
    const[email,setemail]=useState("");
    const[password,setpassword]=useState("")
    const navigate=useNavigate();

    return<div className="bg-slate-300 h-screen flex justify-center">
        <div className="flex flex-col items-center justify-center">
        <div className="bg-white p-8 rounded-lg text-center w-100">
        <Heading label={"Sign In"}></Heading>
        <SubHeading text={"Please Enter your Email and Password to Sign In"} />
        <Input label={"Email"} placeholder={"JohnDoe44@gmail.com"} onChange={e=>{
        setemail(e.target.value)}}/>
        <Input label={"Password"} placeholder={"12345678"} onChange={e=>{
        setpassword(e.target.value)}}/>
        <Button label={"SignIn"}  onClick={
            async()=>{
                const response=await axios.post("http://localhost:3000/api/v1/user/sign-in",{
                    username:email,
                    password:password
                });
                console.log("Hello there")
                console.log(response.data);
                localStorage.setItem("token",response.data.token);
                navigate("/dashboard")
            }
        }/>
        <BottomWarning label={"Don't have an account? No Problem 😉"} to={"/signup"} buttonText={"Sign Up 🙈"} />
        </div>
        </div>
        </div>
}

export default SignIn;
