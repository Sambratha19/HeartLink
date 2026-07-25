import axios from "axios";

const API = axios.create({
  baseURL: "https://heartlinkbackend.onrender.com/auth",
});

API.interceptors.request.use((req) => {
  const token = localStorage.getItem("token");

  if (token) {
    req.headers.Authorization = `Bearer ${token}`;
  }

  return req;
});
export const updateName = async (newName) => {
  const res = await API.put("/name", {
    name: newName,
  });

  return res.data;
};

export const updateBio = async (newBio) => {
  const res = await API.put("/bio", {
    bio: newBio,
  });

  return res.data;
};

export const logout = async () => {
  const token = localStorage.getItem("token");

  const res = await API.post("/logout", {}, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });

  return res.data;
};

export const toggleLastSeen = async (showLastSeen) => {
  const token = localStorage.getItem("token");

  const res = await API.put(
    `/toggle-last-seen?showLastSeen=${showLastSeen}`,
    {},
    {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }
  );

  return res.data;
};