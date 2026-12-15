import api from "../api/api";

export const getAllClearanceTypes = () => api.get("/clearance-types/all");
export const createClearanceType = (data) =>
  api.post("/clearance-types/save", data);
export const updateClearanceType = (id, data) =>
  api.put(`/clearance-types/update/${id}`, data);
export const deleteClearanceType = (id) =>
  api.delete(`/clearance-types/delete/${id}`);
