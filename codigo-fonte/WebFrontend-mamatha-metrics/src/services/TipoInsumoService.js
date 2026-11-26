import { api } from "./Api";

const tipoInsumoService = { 
    getAll: async () => {
    const res = await api.get("/api/TipoInsumo");
    return res.data;
  },

  getById: async (id) => {
    const res = await api.get(`/api/TipoInsumo/${id}`);
    return res.data;
  },

  create: async (tipoInsumo) => {
    const res = await api.post("/api/TipoInsumo", tipoInsumo);
    return res.data;
  },

  update: async (id, tipoInsumo) => {
    const res = await api.put(`/api/TipoInsumo/${id}`, tipoInsumo);
    return res.data;
  },

  remove: async (id) => {
    const res = await api.delete(`/api/TipoInsumo/${id}`);
    return res.data;
  },
};

export default tipoInsumoService;