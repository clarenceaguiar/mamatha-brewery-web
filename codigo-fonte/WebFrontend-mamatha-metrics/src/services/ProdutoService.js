import { api } from "./Api";

const produtosService = {
    getAll: async () => {
    const res = await api.get("/api/produtos");
    return res.data;
  },

  getById: async (id) => {
    const res = await api.get(`/api/produtos/${id}`);
    return res.data;
  },

  create: async (produtos) => {
    const res = await api.post("/api/produtos", produtos);
    return res.data;
  },

  update: async (id, produtos) => {
    const res = await api.put(`/api/produtos/${id}`, produtos);
    return res.data;
  },

  remove: async (id) => {
    const res = await api.delete(`/api/produtos/${id}`);
    return res.data;
  },
};

export default produtosService;