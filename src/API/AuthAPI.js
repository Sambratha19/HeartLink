import axios from 'axios';

const API = axios.create({
    baseURL: "https://heartlinkbackend.onrender.com/auth"
})

export const signup=(data) => API.post("/signup", data);
export const login = (data) =>API.post("/login", data);

