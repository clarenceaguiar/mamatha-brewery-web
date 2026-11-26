import { api } from "./Api";

const unidadeprodutosService = {
    getAll: async () => {
    const res = await api.get("/api/UnidadeProdutos");
    return res.data;
  },

  getById: async (id) => {
    const res = await api.get(`/api/UnidadeProdutos/${id}`);
    return res.data;
  },

  create: async (unidadeprodutos) => {
    const res = await api.post("/api/UnidadeProdutos", unidadeprodutos);
    return res.data;
  },

  update: async (id, unidadeprodutos) => {
    const res = await api.put(`/api/UnidadeProdutos/${id}`, unidadeprodutos);
    return res.data;
  },

  remove: async (id) => {
    const res = await api.delete(`/api/UnidadeProdutos/${id}`);
    return res.data;
  },
};

export default unidadeprodutosService;