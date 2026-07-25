import axios from "axios";

const BASE_URL = "https://heartlinkbackend.onrender.com/message";

export const getChatMessages = async (
    senderId,
    recevierId
) => {

    try {

        const response = await axios.get(
            `${BASE_URL}/${senderId}/${recevierId}`
        );

        return response.data;

    } catch (error) {

        console.log("Error fetching messages:", error);
        return [];

    }
};


export const sendMessage = async (messageData) => {
    try {

        const token = localStorage.getItem("token");

        const response = await axios.post(
            `${BASE_URL}/send`,
            messageData,
            {
                headers: {
                    Authorization: `Bearer ${token}`
                }
            }
        );

        return response.data;

    } catch (error) {

        console.log("Error sending message:", error);

    }
}