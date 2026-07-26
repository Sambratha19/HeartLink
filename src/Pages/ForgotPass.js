import { useState } from "react";
import axios from "axios";
import "./Pages_Styles/AuthModel.css";

export default function ForgotPassword({ close }) {

    const [email, setEmail] = useState("");

    const sendMail = async () => {

        await axios.post(
            "https://heartlinkbackend.onrender.com/auth/forgot-password",
            {
                email
            }
        );
        alert("Password reset link sent to your email.");
        close();


    };

    return (
        <div className="login-popup forgotPass">
            <h2>Forgot Password</h2>
            <input
                placeholder="Email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
            />

            <button onClick={sendMail}>
                Send Reset Link
            </button>

            <button onClick={close}>
                Back to Login
            </button>

        </div>
    );
}