import api from "../api/api";

export const getAllClearanceDocuments = () =>
  api.get("/clearance-documents/all");
export const createClearanceDocument = (data) =>
  api.post("/clearance-documents/save", data);
export const updateClearanceDocument = (id, data) =>
  api.put(`/clearance-documents/update/${id}`, data);
export const deleteClearanceDocument = (id) =>
  api.delete(`/clearance-documents/delete/${id}`);
