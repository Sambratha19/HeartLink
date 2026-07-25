import axios from "axios";
const BASE_URL = "http://localhost:8080";

export const getCurrentUser = () => {
    const token = localStorage.getItem("token");

    return axios.get(`${BASE_URL}/auth/me`, {
        headers: {
            Authorization: `Bearer ${token}`
        }
    });
};

