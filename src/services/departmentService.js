import api from "../api/api";

export const getAllDepartments = () => api.get("/departments/all");
export const createDepartment = (data) => api.post("/departments/save", data);
export const updateDepartment = (id, data) =>
  api.put(`/departments/update/${id}`, data);
export const deleteDepartment = (id) => api.delete(`/departments/delete/${id}`);
export const getFreeDepartments = () => api.get("/departments/free");
