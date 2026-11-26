import { api } from "./Api";

export const fornecedorService = {
  getAll: async () => {
    const res = await api.get("/api/Fornecedores");
    return res.data;
  },

  getById: async (id) => {
    const res = await api.get(`/api/Fornecedores/${id}`);
    return res.data;
  },

  create: async (fornecedor) => {
    const res = await api.post("/api/Fornecedores", fornecedor);
    return res.data;
  },

  update: async (id, fornecedor) => {
    const res = await api.put(`/api/Fornecedores/${id}`, fornecedor);
    return res.data;
  },

  remove: async (id) => {
    const res = await api.delete(`/api/Fornecedores/${id}`);
    return res.data;
  },
};
