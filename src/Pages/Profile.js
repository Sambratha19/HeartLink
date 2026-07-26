import { IoLogOutOutline } from "react-icons/io5";

import { IoCameraOutline } from "react-icons/io5";
import { GoMail } from "react-icons/go";
import { IoIosArrowUp } from "react-icons/io";

import { useNavigate } from "react-router-dom";
import CompanyLogo from "../Common/CompanyLogo";
import { GoChevronRight } from "react-icons/go";
import { useState, useEffect } from "react";
import { FaCheck } from "react-icons/fa";
import { ImCross } from "react-icons/im";
import { getCurrentUser } from "../API/UserDetails";
import AvatarPopUp from "./popups/AvatarPopUp";
import { inviteApi } from "../API/InviteAPi";
import { logout, updateBio } from "../API/UserDetailUpdate";
import Connection from "./Connections/Connections";
import { toggleLastSeen } from "../API/UserDetailUpdate";

import "./Pages_Styles/ProfilePage.css";

function Profile() {
    const navigate = useNavigate();

    console.log(localStorage.getItem("token"));


    const defaultAvatar = "https://github.com/Daniel-devloper/Heart-Link-Assets/blob/main/profile.png?raw=true";
    const [profileImage, setProfileImage] = useState(null);
    const [showAvatarPage, setShowAvatarPage] = useState(false);
    

    const [user, setUser] = useState(null);
    const [bio, setBio] = useState(user?.bio || "");

    const [loading, setloading] = useState(true);
    const [showLastSeen, setShowLastSeen] = useState(false);


    useEffect(() => {
        const fetchUser = async () => {
            try {
                const res = await getCurrentUser();
                setShowLastSeen(res.data.showLastSeen);
                setUser(res.data);
                setBio(res.data.bio || "");
            } catch (err) {
                console.error(err);
            } finally {
                setloading(false);
            }
        };
        fetchUser();
    }, []);

    const handleToggleLastSeen = async () => {
        const newValue = !showLastSeen;
        try{
            await toggleLastSeen(newValue);
            setShowLastSeen(newValue);
        }catch(e){
            console.error(e);
            
        }
    }

    const handleSaveBio = async () => {
        if (!bio.trim()) {
            alert("Bio cannot be empty");
            return;
        }

        try {
            const token = localStorage.getItem("token");
            if (!token) {
                navigate("/");
            }
            await updateBio(bio, token);

            setUser(prev => ({
                ...prev, bio
            }));

            alert("Bio updated");

        } catch (err) {
            console.error(err);
            alert("failed to update");
        }
    }


    const [email, setEmail] = useState("");
    const handleSend = async () => {
        if (!email.endsWith("@gmail.com")) {
            alert("Only Gmail emails allowed");
            return;
        }


        try {
            const token = localStorage.getItem("token");
            if (!token) {
                navigate("/");
            }

            await inviteApi.sendInvite(email, token);
            alert("Invite sent successfully!");
            setEmail("");
        } catch (err) {
            alert("Failed to send invite");
            console.log(err);
        }

        setOnInvite(false);


    };




    const handleClose = () => {
        setEmail("");
        setOnInvite(false);
    };

    const [onInvite, setOnInvite] = useState(false);


    if (loading) return <p>Loading....</p>


    console.log("Avatar:", user?.avatar);


    return (
        <>
            <div className="profile-page">
                <div className="top-bar">
                    <div className="profile-left">
                        <div className="go-back" onClick={() => navigate("/chat")}>
                            <IoIosArrowUp />

                        </div>
                        <CompanyLogo />
                    </div>
                    <div className="profile-right">
                        {!onInvite ? (

                            <div className="profile-invite" onClick={() => setOnInvite(true)}>
                                <img alt="invite" src="https://github.com/Daniel-devloper/Heart-Link-Assets/blob/main/invite%20heart%20icon.png?raw=true" />
                                <p>
                                    Invite your Baddie
                                </p>
                                <GoChevronRight className="arrow-profile" />


                            </div>

                        ) : (
                            <div className="invite-open">
                                <img className="invite-open-icon" alt="invite" src="https://github.com/Daniel-devloper/Heart-Link-Assets/blob/main/invite%20mail1%20icon.png?raw=true"></img>
                                <input
                                    type="email"
                                    placeholder="Enter Mail Invite"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                />
                                <div className="invite-on-btn">
                                    <button className="cancel" onClick={handleClose}><ImCross /></button>
                                    <button className="tick" onClick={handleSend}><FaCheck /></button>
                                </div>



                            </div>
                        )}
                    </div>
                </div>
                <div className="profile-body">
                    <div className="profile-div">
                        <div className="profile-div-left">
                            <div className="user-profile">
                                <div className="div-top-bar-profile">
                                    <div className="edit-avatar">
                                        <img
                                            src={user?.avatar || profileImage || defaultAvatar}
                                            alt="profile"
                                            className="profile-img"

                                        />
                                        <div className="edit-icon" onClick={() => setShowAvatarPage(true)}>
                                            <IoCameraOutline />
                                        </div>
                                    </div>
                                    <div className="userdetail">
                                        <p className="user-name">{user?.name}</p>
                                        <div className="user-email">
                                            <GoMail style={{ fontSize: "14px" }} />
                                            <p>{user?.email}</p>

                                        </div>
                                    </div>



                                </div>

                                {showAvatarPage && (
                                    <div className="avatar-popup">
                                        <div className="avatar-popup-box">
                                            <AvatarPopUp
                                                onClose={() => setShowAvatarPage(false)}
                                                onAvatarUpdate={
                                                    (newAvatar) => {
                                                        setUser(prev => ({ ...prev, avatar: newAvatar }))
                                                        setProfileImage(newAvatar);
                                                    }} />
                                            <button onClick={() => setShowAvatarPage(false)}>
                                                Close
                                            </button>
                                        </div>


                                    </div>
                                )}
                            </div>
                            <div className="user-bio">
                                <div className="user-bio-name">
                                    <img alt="bio icon" src="https://github.com/Daniel-devloper/Heart-Link-Assets/blob/main/Setting%20icons/user%20mood.png?raw=true"></img>
                                    <p>Set Bio</p>
                                </div>
                                <textarea

                                    placeholder="Add your Bio..."
                                    value={bio}
                                    className={`bio-input ${bio.trim() === "" ? "empty" : ""}`}
                                    onChange={(e) => setBio(e.target.value)}>

                                </textarea>
                                <div className="save-btn">
                                    <button onClick={handleSaveBio} >Save</button>
                                </div>
                            </div>
                            <div className="toggle-div theme">
                                <div className="toggle-above">
                                    <img alt="theme" src="https://github.com/Daniel-devloper/Heart-Link-Assets/blob/main/Theme/Light%20theme.png?raw=true">
                                    </img>
                                    <p>Light Mode</p>
                                </div>
                                <div className="toggle">
                                    <div className="outter">
                                        <div className="inner"></div>
                                    </div>
                                </div>

                            </div>
                        </div>
                        <div className="profile-div-right">
                            <div>
                                <Connection />
                            </div>

                            <div className=" change-pass">
                                <div className="title-card name">
                                    <img alt="icon" src="https://raw.githubusercontent.com/Daniel-devloper/Heart-Link-Assets/7603680475274e0322645e34697ab0cd1870690b/Setting%20icons/Change%20Password.png" />
                                    <p>Change Password</p>
                                </div>
                                <IoIosArrowUp className="icon" />

                            </div>



                            <div className="toggle-div title-card show-last-seen">
                                <div className="toggle-above">
                                    <img alt="last-seen" src="https://raw.githubusercontent.com/Daniel-devloper/Heart-Link-Assets/7603680475274e0322645e34697ab0cd1870690b/Setting%20icons/Last%20Seen.png">
                                    </img>

                                    <p>Show Last Seen</p>
                                </div>
                                <div
                                    className={`toggle ${showLastSeen ? "active" : ""}`}
                                    onClick={handleToggleLastSeen}
                                >
                                    <div className="outter">
                                        <div className="inner"></div>
                                    </div>
                                </div>
                            </div>

                            <div className=" block-list">
                                <div className="title-card name">
                                    <img alt="block-list" src="https://raw.githubusercontent.com/Daniel-devloper/Heart-Link-Assets/7603680475274e0322645e34697ab0cd1870690b/Setting%20icons/Block%20List.png"></img>
                                    <p>Block List</p>
                                </div>
                                <IoIosArrowUp className="icon" />

                            </div>
                        </div>
                    </div>



                    <div className="logout"
                        onClick={async () => {
                            localStorage.removeItem("token");
                            try {
                                await logout();
                            } catch (err) {
                                console.error(err);

                            }
                            navigate("/")
                        }}>
                        <div className="logout-icon">
                            <IoLogOutOutline />
                        </div>
                        <span>LogOut
                            <img alt="logout" src="https://github.com/Daniel-devloper/Heart-Link-Assets/blob/main/Setting%20icons/Logout.png?raw=true"></img>
                        </span>
                    </div>
                </div>

            </div>
        </>
    )
}

export default Profile;