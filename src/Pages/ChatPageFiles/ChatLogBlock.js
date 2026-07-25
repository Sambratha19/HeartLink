import { useEffect, useState } from "react";
import { getChatMessages } from "../../API/MessageAPI";
import { formateMessageTime } from "./formateMessageTime";


function ChatLogBlock({ senderId, receiverId, addNewMessage }) {

    const [messages, setMessages] = useState([]);


    useEffect(() => {

        if (!senderId || !receiverId) return;
        const loadMessages = async () => {

            try {

                const data = await getChatMessages(
                    senderId,
                    receiverId
                );

                setMessages(data || []);

            } catch (err) {

                console.log("No messages found");
                setMessages([]);

            }
        };
        loadMessages();

    }, [senderId, receiverId, addNewMessage]);





    return (
        <div className="messages-log">

            {messages.length > 0 &&
                messages.map((msg, index) => (

                    <div
                        key={index}
                        className={
                            msg.senderId === senderId
                                ? "sent-message"
                                : "received-message"

                        }
                    >
                        <div className="msg"><p>{msg.message}</p></div>
                        <div className="time"><p>{formateMessageTime(msg.createdAt)}</p></div>
                    </div>

                ))
            }

        </div>
    );
}

export default ChatLogBlock;