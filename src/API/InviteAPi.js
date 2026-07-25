import axios from "axios";

const API = axios.create({
  baseURL: "https://heartlinkbackend.onrender.com",
});

API.interceptors.request.use((config) => {

  const token = localStorage.getItem("token");

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

export const inviteApi = {

  sendInvite: (email) => {
    return API.post(`/invite/send?email=${email}`);
  },

  getMyInvites: () => {
    return API.get("/invite/my");
  }

};