import api from "../api/api";

export const getAllOfficers = () => api.get("/officers/all");
export const createOfficer = (data) => api.post("/officers/save", data);
export const updateOfficer = (id, data) =>
  api.put(`/officers/update/${id}`, data);
export const deleteOfficer = (id) => api.delete(`/officers/delete/${id}`);
export const getOfficerById = (id) => api.get(`/officers/${id}`);
export const addClearanceTypeToOfficer = (officerId, clearanceTypeId) =>
  api.put(`/officers/${officerId}/clearance-types/${clearanceTypeId}`);
export const changeOfficerDepartment = (officerId, deptNumber) =>
  api.patch(`/officers/${officerId}/department`, null, {
    params: { deptNumber },
  });
