import { api } from "./Api";

const unidadeInsumoService = {
    getAll: async () => {
    const res = await api.get("/api/UnidadeInsumo");
    return res.data;
  },

  getById: async (id) => {
    const res = await api.get(`/api/UnidadeInsumo/${id}`);
    return res.data;
  },

  create: async (unidadeInsumo) => {
    const res = await api.post("/api/UnidadeInsumo", unidadeInsumo);
    return res.data;
  },

  update: async (id, unidadeInsumo) => {
    const res = await api.put(`/api/UnidadeInsumo/${id}`, unidadeInsumo);
    return res.data;
  },

  remove: async (id) => {
    const res = await api.delete(`/api/UnidadeInsumo/${id}`);
    return res.data;
  },
};

export default unidadeInsumoService;