import api from "../api/api";

export const getAllClearanceDocuments = () =>
  api.get("/clearance-documents/all");
export const createClearanceDocument = (data, clearanceRequestId) =>
  api.post(`/clearance-documents/save`, data, {
    params: { clearanceRequestId },
  });
export const updateClearanceDocument = (id, data) =>
  api.put(`/clearance-documents/update/${id}`, data);
export const deleteClearanceDocument = (id) =>
  api.delete(`/clearance-documents/delete/${id}`);
export const getDocumentsOfStudent = (regNumber) =>
  api.get(`/clearance-documents/student/${regNumber}`);
