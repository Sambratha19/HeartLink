import axios from 'axios';

const API = axios.create({
    baseURL: "http://localhost:8080/auth"
})

export const signup=(data) => API.post("/signup", data);
export const login = (data) =>API.post("/login", data);

