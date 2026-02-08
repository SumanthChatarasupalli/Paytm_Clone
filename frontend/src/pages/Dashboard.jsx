import {Appbar} from "../components/Appbar";
import { Balance } from "../components/Balance";
import { useEffect } from "react";
import Users from "../components/Users";

// useEffect(()=>{
//     axios.fetch
// },[])

//Need to write the backend logic here i.e integrating the backend to get the balance
const Dashboard=(props)=>{
 return <div>
    <Appbar name={"S"}/>   {/* need to pass the first letter of the username here */}
    <Balance value={"5000"} />
    <Users />
 </div>
}

export default Dashboard;