import {BottomWarning} from "../components/BottomWarning"
import { Heading } from "../components/heading"
import {InputBox} from "../components/InputBox"
import { SubHeading } from "../components/subheading"
import { Button } from "../components/Button"
import { Navigate, useNavigate } from "react-router-dom";
import { useState } from "react"
import axios from "axios"

export const SignUp = () => {
    const [firstname, setfirstname] = useState("");
    const [lastname, setlastname] = useState("");
    const [username, setusername] = useState("");
    const [password, setpassword] = useState("");
    const navigate = useNavigate();


    return <div className="bg-slate-300 h-screen flex justify-center">
    <div className="flex flex-col justify-center">
      <div className="rounded-lg bg-white w-80 text-center p-2 h-max px-4">
        <Heading label={"Sign up"} />
        <SubHeading label={"Enter your infromation to create an account"} />

        <InputBox  onChange={e=>{
            setfirstname(e.target.value);
        }} placeholder="John" label={"First Name"} />

        <InputBox onChange={e=>{
            setlastname(e.target.value)
        }} placeholder="Doe" label={"Last Name"} />

        <InputBox onChange={e=>{
            setusername(e.target.value)
        }} placeholder="kavya@gmail.com" label={"Email"} />

        <InputBox onChange={e=>{
            setpassword(e.target.value)
        }} placeholder="123456" label={"Password"} />
        <div className="pt-4">

        <Button onClick={async ()=>{
            const response = await axios.post("http://localhost:3001/api/v1/user/signup",{
                username,
                firstName : firstname,
                lastName : lastname,
                password
            })
            localStorage.setItem("token",response.data.token);
            navigate("/dashboard")
        }} label={"Sign up"} />
        </div>
        <BottomWarning label={"Already have an account?"} buttontext={"Sign in"} to={"/signin"} />
      </div>
    </div>
  </div>
}