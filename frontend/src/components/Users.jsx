import { useEffect, useState } from "react"
import { Button } from "./button";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export const Users = () => {
    const [users, setusers] = useState([]);
    const [filter,setfilter] = useState("");

    useEffect(()=>{
        axios.get("http://localhost:3001/api/v1/user/bulk?filter="+filter)
        .then(response => {
        setusers(response.data.user)
    })
    },[filter])
    

    return <>
        <div className="font-bold mt-6 mb-2 text-lg">
            Users
        </div>
        <div>
            <input onChange={e => {
                setfilter(e.target.value)
            }} type="text" placeholder="Search Users..." className="w-full border px-2 py-1 rounded border-slate-200"/>
        </div>
        <div className="my-4">
            {users.map(user => <User user={user}/>)}
        </div>
    </>
}


function User({user}){
    const navigate = useNavigate();
    return <div className="flex justify-between">
        <div className="flex">
            <div className="rounded-full h-12 w-12 bg-slate-200 flex justify-center mt-1 mr-2">
                <div className="flex flex-col justify-center h-full text-xl">
                    {user.firstName[0]}
                </div>
            </div>
            <div className="flex flex-col justify-center h-ful">
                <div>
                    {user.firstName} {user.lastName}
                </div>
            </div>
        </div>

        <div className="flex flex-col justify-center h-ful">
            <Button onClick={e=>{
                navigate("/sendmoney?id="+ user._id + "&name=" + user.firstName)
            }} label={"Send Money"} />
        </div>
    </div>
}