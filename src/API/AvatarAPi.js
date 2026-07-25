import axios from "axios";

const API = axios.create({
  baseURL: "https://heartlinkbackend.onrender.com",
});

API.interceptors.request.use((req) =>{
    const token = localStorage.getItem("token");
    if(token){
        req.headers.Authorization=token
    }
    return req;
});


export const getAllAvatar = async () =>{
    const res=await API.get("/avatars");
    return res.data;
}

export const searchAvatars=async (query) =>{
    const res= await API.get(`/avatars/search?q=${query}`);
    return res.data;
};

export const updateUserAvatar = async (avatarUrl) => {
    const token = localStorage.getItem("token");

    const res = await API.put(
        "/auth/avatar",
        {
            avatar: avatarUrl,
        },
        {
            headers: {
                Authorization: `Bearer ${token}`,
            },
        }
    );

    return res.data;
};
