import { api } from "./Api";

const despesasService = { 
  getAll: async () => {
    const res = await api.get("/api/despesas");
    return res.data;
  },

  getById: async (id) => {
    const res = await api.get(`/api/despesas/${id}`);
    return res.data;
  },

  create: async (despesas) => {
    const res = await api.post("/api/despesas", despesas);
    return res.data;
  },

  update: async (id, despesas) => {
    const res = await api.put(`/api/despesas/${id}`, despesas);
    return res.data;
  },

  remove: async (id) => {
    const res = await api.delete(`/api/despesas/${id}`);
    return res.data;
  },
};

export default despesasService;