import { api } from "./Api";

export const vendasService = {
  // GET all vendas
  getAll: async () => {
    const res = await api.get("/api/vendas");
    return res.data;
  },

  // GET venda by Id
  getById: async (id) => {
    const res = await api.get(`/api/vendas/${id}`);
    return res.data;
  },

  // POST create venda
  create: async (venda) => {
    const res = await api.post("/api/vendas", venda);
    return res.data;
  },

  // PUT update venda
  update: async (id, venda) => {
    const res = await api.put(`/api/vendas/${id}`, venda);
    return res.data;
  },

  // DELETE remove venda
  remove: async (id) => {
    const res = await api.delete(`/api/vendas/${id}`);
    return res.data;
  },
};
