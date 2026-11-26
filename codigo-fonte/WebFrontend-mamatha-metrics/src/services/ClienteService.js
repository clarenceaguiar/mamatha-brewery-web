import { api } from "./Api";

export const clienteService = {
   getAll: async () => {
    const res = await api.get("api/cliente");
    return res.data;
  },

  getById: async (id) => {
    const res = await api.get(`api/cliente/${id}`);
    return res.data;
  },

  create: async (cliente) => {
    const res = await api.post("api/cliente", cliente);
    return res.data;
  },

  update: async (id, cliente) => {
    await api.put(`api/cliente/${id}`, cliente);
  },

  remove: async (id) => {
    await api.delete(`api/cliente/${id}`);
  },
};
