import axios from "axios";

// Base URL da API
const api = axios.create({
  baseURL: "http://localhost:3000/api",
});

// Chamados
export const getChamados = () => api.get("/chamados");
export const getChamado = (id) => api.get(`/chamados/${id}`);
export const createChamado = (dados) => api.post("/chamados", dados);
export const updateChamado = (id, dados) => api.put(`/chamados/${id}`, dados);
export const deleteChamado = (id) => api.delete(`/chamados/${id}`);

// Responsáveis
export const getResponsaveis = () => api.get("/responsaveis");
export const getResponsavelMenorCarga = () => api.get("/responsaveis/menor-carga");