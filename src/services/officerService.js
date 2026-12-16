import api from "../api/api";

export const getAllOfficers = () => api.get("/officers/all");
export const createOfficer = (data) => api.post("/officers/save", data);
export const updateOfficer = (id, data) =>
  api.put(`/officers/update/${id}`, data);
export const deleteOfficer = (id) => api.delete(`/officers/delete/${id}`);
export const getOfficerById = (id) => api.get(`/officers/${id}`);
