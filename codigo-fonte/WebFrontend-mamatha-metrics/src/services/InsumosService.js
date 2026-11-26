import { api } from "./Api";

const insumosService = { 
  getAll: async () => {
    const res = await api.get("api/insumos");
    return res.data;    
  },

  getById: async (id) => {
    const res = await api.get(`api/insumos/${id}`);
    return res.data;
  },

  create: async (insumos) => {
    const res = await api.post("api/insumos", insumos);
    return res.data;
  },

  update: async (id, insumos) => {
    await api.put(`api/insumos/${id}`, insumos);
  },

  remove: async (id) => {
    await api.delete(`api/insumos/${id}`);
  },
};

export default insumosService;