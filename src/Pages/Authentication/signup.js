import { useState } from "react";
import { signup } from "../../API/AuthAPI";


function Signup({ close }) {
    
    const [form, setForm]=useState({
        name:"",
        email:"",
        password:""
    });

    const handleSubmit = async () =>{
        try{
            const res= await signup(form);
            alert(res.data);
            close();
        }catch(err){
            console.error(err);
            alert("SignUp Failed");
        }
    }

    const handleChange=(e) =>{
        setForm({
            ...form,
            [e.target.name]:e.target.value
        });
    };

    return (<>
            <div className="signup-popup">
                <h2>Sign Up</h2>
                <div className="get-input">

                    <input
                    name="name"
                     type="text" placeholder="Nick Name" 
                    onChange={handleChange}/>
                    <input
                    name="email"
                     type="email" placeholder="Email" 
                    onChange={handleChange}/>
                    <input
                    name="password"
                     type="password" placeholder="Password" 
                    onChange={handleChange}/>
                </div>
                <div className="btn">
                    <button onClick={handleSubmit}>Sign Up</button>
                    {/* <button onClick={close}>Cancel</button> */}
                </div>

            </div>
        </>
    )
}

export default Signup;