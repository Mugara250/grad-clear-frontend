import api from "../api/api";

export const getAllClearanceRequests = () => api.get("/clearance-requests/all");
export const createClearanceRequest = (data) =>
  api.post("/clearance-requests/save", data);
export const updateClearanceRequest = (id, data) =>
  api.put(`/clearance-requests/update/${id}`, data);
export const deleteClearanceRequest = (id) =>
  api.delete(`/clearance-requests/delete/${id}`);
export const getClearanceRequestsByStatus = (status) =>
  api.get("/clearance-requests/by-status", { params: { status } });
export const changeClearanceRequestStatus = (id, status) =>
  api.patch(`/clearance-requests/${id}/status`, null, { params: { status } });
export const getClearanceRequestById = (id) =>
  api.get(`/clearance-requests/${id}`);
