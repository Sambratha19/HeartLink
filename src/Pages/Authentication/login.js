import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../../API/AuthAPI";
import ForgotPassword from "../ForgotPass";


function Login({ close }) {
    const navigate = useNavigate();
    const [forgotpass, setForgotpass] = useState(false);
    const [form, setForm] = useState({
        email: "",
        password: ""
    });

    const handleChange = (e) => {
        setForm({
            ...form,
            [e.target.name]: e.target.value
        });
    };

    const handleSubmit = async () => {
        try {
            const res = await login(form)
            // console.log(res.data);
            localStorage.setItem("token", res.data.token);
            alert("Welcome " + form.name);
            navigate("/chat");
        } catch (err) {
            console.error(err);
            alert("Unable to SignUp");
        }
    }
    const forgotPassword = () => {
        setForgotpass(true);
    };

    return (
        <> {!forgotpass ? (
            <div className="login-popup">
                <h2>Login</h2>
                <div className="get-input">
                    <input
                        name="email"
                        type="email" placeholder="Email" onChange={handleChange} />
                    <input
                        name="password"
                        type="password" placeholder="Password" onChange={handleChange} />
                </div>
                <div className="btn">
                    <button onClick={handleSubmit}>Login</button>
                    {/* <button onClick={close}>Cancel</button> */}
                </div>
                <div className="forgotPass">
                    <button onClick={forgotPassword}>forgot password</button>
                </div>

            </div>

        ) : (
             <ForgotPassword
                close={() => setForgotpass(false)}
            />
        )
        }


        </>
    )
}

export default Login;