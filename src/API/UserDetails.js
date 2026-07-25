import axios from "axios";
const BASE_URL = "https://heartlinkbackend.onrender.com";

export const getCurrentUser = () => {
    const token = localStorage.getItem("token");

    return axios.get(`${BASE_URL}/auth/me`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
};

