// import { IoMdClose } from "react-icons/io";
import { GoChevronDown } from "react-icons/go";
import { useEffect, useState } from "react";
import { getCurrentUser } from "../API/UserDetails";
import { useNavigate } from "react-router-dom";
import CompanyLogo from "../Common/CompanyLogo";
import { getMyConnections } from "../API/getConnections";
import "./Pages_Styles/ChatLog.css";
import ChatInput from "./ChatPageFiles/ChatInput";
import { formateMessageTime } from "./ChatPageFiles/formateMessageTime";
import ChatLogBlock from "./ChatPageFiles/ChatLogBlock";
import { sendMessage } from "../API/MessageAPI";
import VideoCall from "./ChatPageFiles/VideoCall";
function ChatLog() {

    const navigate = useNavigate();
    const [profileImage, setProfileImage] = useState(null);

    const [user, setUser] = useState(null);

    const [connections, setConnections] = useState([]);

    const [selectFriend, setSelectFriend] = useState(null);


    useEffect(() => {

        getCurrentUser()
            .then(res => {
                setProfileImage(res.data.avatar);
                setUser(res.data);
            })
            .catch(err => {
                console.log("ERROR:", err.response || err);
            });
    }, []);


    useEffect(() => {
        getMyConnections()
            .then((res) => {
                setConnections(res.data);

            })
            .catch((err) => {
                console.log(("ERROR: " + err.response || err));

            })
    }, [])


    const defaultavatar = "https://github.com/Daniel-devloper/Heart-Link-Assets/blob/main/profile.png?raw=true";


    const [newMessages, setNewMessages] = useState(false);
    
    const addNewMessage = () => {
        setNewMessages(prev =>!prev);
        console.log(newMessages); //extra
    };
    
    const [videoCall, setVideoCall]=useState(false);

    return (
        <>
            <div className="chat-container">
                <div className="top-bar">
                    <CompanyLogo />
                    <div className="right">
                        <div className="notification">
                            <img src="https://github.com/Daniel-devloper/Heart-Link-Assets/blob/main/received.png?raw=true" alt="notification"/>
                            <div className="count">
                                4
                            </div>
                        </div>
                        <div className="btn invite">
                            <img className="invite-icon" alt="invite" src="https://github.com/Daniel-devloper/Heart-Link-Assets/blob/main/invite%20heartbeat%20icon.png?raw=true"></img>
                            <div className="words">

                                <p>Invite</p>
                                < GoChevronDown className="invite-arrow" />
                            </div>
                        </div>
                        <div className="btn profile" onClick={() => navigate("/profile")}>
                            <img className="profile-icon" alt="avatar" src={user?.avatar || profileImage || defaultavatar}></img>
                            <div className="words">
                                <p>{user?.name}</p>
                                <GoChevronDown className="profile-arrow" />
                            </div>


                        </div>

                    </div>
                </div>
                <div className="log">
                    <div className="left-panel">
                        {connections.length === 0 ? (
                            <p>No connectiosn yet</p>
                        ) : (
                            connections.map((friend) => (
                                <div key={friend.id}
                                    className={`each-friend ${selectFriend?.id === friend.id ? "active" : ""
                                        }`}
                                    onClick={() => setSelectFriend(friend)}
                                >
                                    <img
                                        src={friend.avatar || defaultavatar}
                                        alt="avatar"
                                    />

                                    <p style={{
                                        color: friend.is_active ? "green" : "red"
                                    }}>Active</p>




                                    <div className="friend-detail">
                                        <strong>{friend.name}</strong>
                                        {!friend.name && (
                                            <p style={{ fontSize: "9px", color: "red" }}>
                                                {friend.email}
                                            </p>
                                        )}
                                        <small>   {friend?.showLastSeen && friend?.lastSeen
                                            ? formateMessageTime(friend?.lastSeen)
                                            : "Last seen hidden"}
                                        </small>



                                    </div>
                                </div>
                            ))
                        )
                        }
                    </div>

                    <div className="right-panel">
                        {!selectFriend ? (
                            <div className="empty-chat">
                                <h3>Select a user to start chat</h3>
                            </div>

                        ) : (
                            <div className="chat-box">

                                <div className="chat-header">
                                    <div className="detail">
                                        <img
                                            src={selectFriend.avatar || defaultavatar}
                                            alt="avatar"
                                        />
                                        <p>
                                            <span>{selectFriend.name || "Pending User"}</span>
                                            <small>   {selectFriend?.showLastSeen && selectFriend?.lastSeen
                                                ? formateMessageTime(selectFriend?.lastSeen)
                                                : "Last seen hidden"}
                                            </small>
                                        </p>
                                    </div>

                                    <div className="contact-icon">
                                        <img alt="contact" src="https://github.com/Daniel-devloper/Heart-Link-Assets/blob/main/gift.png?raw=true" />
                                        <img alt="contact" src="https://github.com/Daniel-devloper/Heart-Link-Assets/blob/main/videocall.png?raw=true" 
                                        onClick={()=>setVideoCall(true)}/>

                                        {
                                            videoCall && <VideoCall/>
                                        }
                                        <div className="close-chat"
                                            onClick={() => setSelectFriend(null)}>
                                            <img alt="close" src="https://github.com/Daniel-devloper/Heart-Link-Assets/blob/main/close.png?raw=true" />
                                        </div>
                                    </div>

                                </div>
                                <div className="chat-body">
                                    <div className="chat-message">
                                        <ChatLogBlock
                                            senderId={user.id}
                                            receiverId={selectFriend.id}
                                            addNewMessage={sendMessage} />
                                    </div>


                                    <div className="chat-input">
                                        <ChatInput
                                            senderId={user.id}
                                            receiverId={selectFriend.id}
                                            addNewMessage={addNewMessage}
                                        />
                                    </div>


                                </div>
                            </div>
                        )}
                    </div>
                </div>
                <div className="footer">

                </div>
            </div>
        </>
    )
}

export default ChatLog;