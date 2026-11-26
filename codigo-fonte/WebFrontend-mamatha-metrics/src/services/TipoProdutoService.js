import { api } from "./Api";

const TipoProdutoService = { 
    getAll: async () => {
    const res = await api.get("/api/TipoProdutos");
    return res.data;
  },

  getById: async (id) => {
    const res = await api.get(`/api/TipoProdutos/${id}`);
    return res.data;
  },

  create: async (tipoprodutos) => {
    const res = await api.post("/api/TipoProdutos", tipoprodutos);
    return res.data;
  },

  update: async (id, tipoprodutos) => {
    const res = await api.put(`/api/TipoProdutos/${id}`, tipoprodutos);
    return res.data;
  },

  remove: async (id) => {
    const res = await api.delete(`/api/TipoProdutos/${id}`);
    return res.data;
  },
};

export default TipoProdutoService;