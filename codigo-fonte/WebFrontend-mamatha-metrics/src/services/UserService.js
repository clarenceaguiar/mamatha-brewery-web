// src/services/UserService.js
import { api } from "./Api";
import { userContextStore } from "../Contexts/UserContextStore";

export const userService = {
  getJwtToken: () => userContextStore.getToken(),
  setJwtToken: (token) => userContextStore.setToken(token),

  authenticate: async (email, password) => {
    const res = await api.post("/api/Users/authenticate", { email, password });

    if (res.data?.jwtToken) {
      userContextStore.setToken(res.data.jwtToken);
    }
    return res.data;
  },

  refreshToken: async () => {
    const res = await api.post("/api/Users/refresh-token", {});
    if (res.data?.jwtToken) {
      userContextStore.setToken(res.data.jwtToken);
    }
    return res.data;
  },

  logout: async () => {
    await api.post("/api/Users/logout", {});
    userContextStore.clear();
  },

  getAll: async () => {
    const res = await api.get("/api/Users");
    return res.data;
  },

  getById: async (id) => {
    const res = await api.get(`/api/Users/${id}`);
    return res.data;
  },

  create: async (user) => {
    const res = await api.post("/api/Users/register", user);
    return res.data;
  },

  update: async (id, user) => {
    return await api.put(`/api/Users/${id}`, user);
  },

  remove: async (id) => {
    return await api.delete(`/api/Users/${id}`);
  },
};
