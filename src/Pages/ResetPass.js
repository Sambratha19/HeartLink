import { useSearchParams } from "react-router-dom";
import { useState } from "react";
import axios from "axios";

export default function ResetPassword(){

    const [searchParams] = useSearchParams();

    const email = searchParams.get("email");

    const [password,setPassword] = useState("");

    const [confirmPassword,setConfirmPassword] = useState("");

    const updatePassword = async ()=>{

        if(password!==confirmPassword){
            alert("Passwords do not match");
            return;
        }

        await axios.post(
            "https://heartlinkbackend.onrender.com/auth/reset-password",
            {
                email,
                password
            }
        );

        alert("Password Updated");
    };

    return(

        <div>

            <input
                type="password"
                placeholder="New Password"
                value={password}
                onChange={(e)=>setPassword(e.target.value)}
            />

            <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e)=>setConfirmPassword(e.target.value)}
            />

            <button onClick={updatePassword}>
                Update Password
            </button>

        </div>
    );
}