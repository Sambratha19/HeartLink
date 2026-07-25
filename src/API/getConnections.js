import axios from "axios"

const API = axios.create({
    baseURL: "https://heartlinkbackend.onrender.com"
})



API.interceptors.request.use((req) =>{
    const token=localStorage.getItem("token");

    if(token){
        req.headers.Authorization=`Bearer ${token}`;
  
    }

    return req;
})


export const getMyConnections = () => API.get("/connection/my");
export const getSentConnections = () => API.get("/invite/sent");
export const getReceviedConnections = () => API.get("/invite/received");