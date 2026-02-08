import Heading from "../components/Heading"
import Input from "../components/Input"
import SubHeading from "../components/SubHeading"
import { Button } from "../components/Button"
import BottomWarning from "../components/BottomWarning"
import { useState} from "react"
import SignIn from "./signin"
import axios from "axios";
import { useNavigate } from "react-router-dom"

const singonclick=()=>{
    console.log("signon button clicked");
}

const SignUp=()=>{
const[firstname,setfirstname]=useState("");
const[lastname,setlastname]=useState("");
const[email,setemail]=useState("");
const[password,setpassword]=useState("");
const navigate = useNavigate();

    return<div className="bg-slate-300 h-screen flex justify-center">
        <div className="flex flex-col items-center justify-center">
        <div className="bg-white p-8 rounded-lg text-center w-100">
        <Heading label={"Sign Up"}></Heading>
        <SubHeading text={"Enter your Information to create an Account"} />
        <Input label={"First Name"} placeholder={"John"} onChange={e =>{
            setfirstname(e.target.value)}}/>
        <Input label={"Last Name"} placeholder={"Doe"} onChange={e=>{
            setlastname(e.target.value)}}/>
        <Input label={"Email"} placeholder={"JohnDoe44@gmail.com"}   onChange={e=>{
            setemail(e.target.value)}}/>
        <Input label={"Password"} placeholder={"12345678"} onChange={e=>{
            setpassword(e.target.value)}}/>
        <Button onClick={
        async()=>{
                const response= await axios.post("http://localhost:3000/api/v1/user/signup",{
                    firstName: firstname,
                    lastName: lastname,
                    username: email,
                    password
                });
                localStorage.setItem("token",response.data.token);
                navigate("/dashboard");
            
        }}  label={"SignUp"} />
        <BottomWarning label={"Already have an account?"} to={"/signin"} buttonText={"Sign In"} />
        </div>
        </div>
        </div>
}

export default SignUp;