import { useEffect, useState } from "react";
import { getMyConnections, getReceviedConnections, getSentConnections } from "../../API/getConnections";
// import { getUserByEmail } from "../../API/UserDetails";

function Connection() {
    const [connections, setConnections] = useState([]);
    const [sent, setSent] = useState([]);
    const [received, setReceived] = useState([]);

    const [connectionsPopup, setConnectionsPopup] = useState(false);
    const [sentPopup, setSentPopup] = useState(false);
    const [receivedPopup, setReceivedPopup] = useState(false);
    const defaultAvatar = "https://github.com/Daniel-devloper/Heart-Link-Assets/blob/main/profile.png?raw=true";


    const fetchData = async () => {
        try {
            const res1 = await getMyConnections();


            const res2 = await getSentConnections();
            const res3 = await getReceviedConnections();

            
            setConnections(res1.data);
            setSent(res2.data);
            setReceived(res3.data);

        } catch (err) {
            console.error(err);

        }
    }



    useEffect(() => {
        fetchData();
    }, [])



    return (
        <>
            <div className="connection">
                <div className={`invite ${connectionsPopup ? "active" : ""}`}
                    onClick={() => setConnectionsPopup(true)}>
                    <img alt="connected" src="https://github.com/Daniel-devloper/Heart-Link-Assets/blob/main/Setting%20icons/total%20connection.png?raw=true"></img>
                    <div className="details">
                        <p className="count">{connections.length}</p>
                        <p>Total Connection</p>
                    </div>

                </div>
                <div className={`invite ${connectionsPopup ? "active" : ""}`}
                    onClick={() => setReceivedPopup(true)}>

                    <img alt="invited" src="https://github.com/Daniel-devloper/Heart-Link-Assets/blob/main/Setting%20icons/Invite%20Received.png?raw=true"></img>
                    <div className="details">
                        <p className="count">{received.length}</p>

                        <p>Invite Recevied</p>
                    </div>

                </div>
                <div className={`invite ${connectionsPopup ? "active" : ""}`}
                    onClick={() => setSentPopup(true)}>

                    <img alt="invite sent" src="https://github.com/Daniel-devloper/Heart-Link-Assets/blob/main/Setting%20icons/Invite%20Recived.png?raw=true"></img>
                    <div className="details">
                        <p className="count">{sent.length}</p>

                        <p>Invite Sent</p>
                    </div>

                </div>

                {
                    (connectionsPopup || sentPopup || receivedPopup)
                    &&
                    <div className="popup-overlay">
                        <div className="popup-box">
                            <h3>
                                {connectionsPopup && "Connections"}
                                {sentPopup && "Sent Requests"}
                                {receivedPopup && "Received Requests"}
                            </h3>

                            <div className="list-connections">

                                {connectionsPopup && connections.map((friends) => (

                                    <div key={friends.id}>
                                        <p className="firend-name">{friends?.name || "User Not In"}</p>
                                        <p className="firend-email">{friends.email}</p>
                                    </div>
                                ))}

                                {
                                    sentPopup && sent.map((invite) => (
                                        <div key={invite.id}>
                                            <img
                                                src={invite.receiver?.avatar ? invite.avatar : defaultAvatar}
                                                alt={invite?.name || "user"}
                                                className="avatar"
                                            />
                                            <p style={{
                                                color:
                                                invite.status ==="PENDING"
                                                ? "orange"
                                                : invite.status ==="ACCEPTED"
                                                ? "green"
                                                : "red"
                                            }}>{invite.status}</p>
                                            <p>{invite.receiver?.email}</p>
                                            <p>{invite.receiver?.name || "Name Not In"}</p>
                                        </div>
                                    ))
                                }
                                {
                                    receivedPopup && received.map((invite) => (
                                        <div key={invite.id}>
                                            <img
                                                src={invite.sender?.avatar || defaultAvatar}
                                                className="avatar"
                                                alt="avatar"
                                            />
                                            <p style={{
                                                color:
                                                invite.status ==="PENDING"
                                                ? "orange"
                                                : invite.status ==="ACCEPTED"
                                                ? "green"
                                                : "red"
                                            }}>{invite.status}</p>
                                            <p>{invite.sender?.email}</p>
                                            <p>{invite.sender?.name||"No Name"} </p>
                                        </div>
                                    ))
                                }

                            </div>

                            <button onClick={() => {
                                setConnectionsPopup(false);
                                setSentPopup(false);
                                setReceivedPopup(false);
                            }}>
                                Close
                            </button>
                        </div>
                    </div>
                }
            </div>
        </>
    )
}

export default Connection;