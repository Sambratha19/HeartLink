import { useState } from "react";
import "./Pages_Styles/home.css";

import CompanyLogo from "../Common/CompanyLogo";
import AuthModel from "./Authentication/AuthModel";
function HomePage({Setpage}) {
    
    const [showPopup, setShowPopup]=useState(false);
    const [mode, setMode]=useState("login");
    return (
        <>
            <div className="HomeDiv1">
                <div className="top-bar">
                    <CompanyLogo/>
                    <div className="menu">
                        <div className="menu-name">
                            <p>Home</p>
                            <p>Features</p>
                            <p>About</p>
                            <p>Contact</p>
                        </div>
                        <div className="authentication">
                            <button className="login"
                            onClick={() =>{
                                setMode("login");
                                setShowPopup(true);
                            }}>
                                Login
                            </button>

                            <button className="signup"
                            onClick={() =>{
                                setMode("signup");
                                setShowPopup(true);
                            }}>
                                Sign Up
                            </button>

                            {showPopup && (
                                <AuthModel
                                mode={mode}
                                close={() =>setShowPopup(false)}

                                />
                            )}
                        </div>
                    </div>
                </div>
                <div className="bodycontent">
                    <div className="mid">

                        <div className="mid-div1">
                            <p className="line1">Connect <span>Heart-to-Heart,</span> Chat Privatly.</p>
                            <p className="line2">Private, secure messaging for your loved one.</p>
                        </div>

                    </div>
                    <div className="buttom">
                        <div className="feature div1">
                            <img alt="feature" src="https://github.com/Daniel-devloper/Heart-Link-Assets/blob/main/lock.png?raw=true"></img>
                            <p className="short">Private Chat</p>
                            <p className="define">Secure conversations with complete end-to-end encryption.</p>
                        </div>
                        <div className="feature div2">
                            <img  alt="feature" src="https://github.com/Daniel-devloper/Heart-Link-Assets/blob/main/email.png?raw=true"></img>
                            <p className="short">Invite Only</p>
                            <p className="define">Access is restricted through trusted email invitations only.</p>

                        </div>
                        <div className="feature div3">
                            <img alt="feature" src="https://github.com/Daniel-devloper/Heart-Link-Assets/blob/main/gift.png?raw=true"></img>
                            <p className="short">Create Gifts</p>
                            <p className="define">Send personalized surprises and meaningful digital gifts.</p>

                        </div>
                        <div className="feature div4">
                            <img alt="feature" src="https://github.com/Daniel-devloper/Heart-Link-Assets/blob/main/videocall.png?raw=true"></img>
                            <p className="short">Love Calls</p>
                            <p className="define">Connect instantly with voice and video calls full of emotion.</p>

                        </div>
                    </div>
                </div>
            </div>
        </>
    )
}

export default HomePage;