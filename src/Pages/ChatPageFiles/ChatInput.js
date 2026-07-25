import { useState } from "react";
import { sendMessage } from "../../API/MessageAPI";

function ChatInput({
    senderId,
    receiverId,
    addNewMessage
}) {

    const [message, setMessage] = useState("");

    const handleSendMessage = async () => {

        if (!message.trim()) return;

        const messageData = {
            senderId,
            receiverId,
            message,
            status: "sent"
        };

        await sendMessage(messageData);


        setMessage("");

    };

    return (
        <div className="chat-input">

            <input
                type="text"
                placeholder="Type a message..."
                value={message}
                onChange={(e) => setMessage(e.target.value)}
            />

            <button onClick={handleSendMessage}>
                <img src="https://github.com/Daniel-devloper/Heart-Link-Assets/blob/main/send.png?raw=true" alt="Send"/>
            </button>

        </div>
    );
}

export default ChatInput;