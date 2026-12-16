import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import {
  addClearanceTypeToOfficer,
  changeOfficerDepartment,
  getOfficerById,
} from "../services/officerService";
import { getStudentsOfOfficer } from "../services/studentService";
import showError from "../utilities/showError";
import { getFreeDepartments } from "../services/departmentService";
import { getAllClearanceTypes } from "../services/clearanceTypeService";

const OfficerDetailPage = () => {
  const id = window.location.pathname.split("/").pop();
  const [officer, setOfficer] = useState(null);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [allTypes, setAllTypes] = useState([]);
  const [freeDepts, setFreeDepts] = useState([]);
  const [chosenTypeId, setChosenTypeId] = useState("");
  const [chosenDeptNumber, setChosenDeptNumber] = useState("");

  async function loadOfficer() {
    const response = await getOfficerById(id);
    setOfficer(response.data);
  }

  async function loadFreeDepartments() {
    const response = await getFreeDepartments();
    setFreeDepts(response.data);
  }

  async function loadData() {
    try {
      setLoading(true);
      setError("");
      setOfficer(null);

      await loadOfficer();

      const studentsResponse = await getStudentsOfOfficer(id);
      setStudents(studentsResponse.data);

      const typesResponse = await getAllClearanceTypes();
      setAllTypes(typesResponse.data);

      await loadFreeDepartments();
    } catch (error) {
      setError(showError(error));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, [id]);

  async function handleAddType() {
    if (!chosenTypeId) return;
    setError("");
    setMessage("");
    try {
      const response = await addClearanceTypeToOfficer(id, chosenTypeId);
      setMessage(response.data);
      setChosenTypeId("");
      await loadOfficer();
    } catch (error) {
      setError(showError(error));
    }
  }

  async function handleChangeDepartment() {
    if (!chosenDeptNumber) return;
    setError("");
    setMessage("");
    try {
      const response = await changeOfficerDepartment(
        id,
        Number(chosenDeptNumber),
      );
      setMessage(response.data);
      setChosenDeptNumber("");
      await loadOfficer();
      await loadFreeDepartments();
    } catch (error) {
      setError(showError(error));
    }
  }
  return (
    <div>
      <Link className="text-blue-600 underline" to="/officers">
        Back to officers
      </Link>
      <h2 className="my-4 text-xl font-semibold">Officer details</h2>

      {loading && <p>Loading...</p>}
      {message && <p className="mb-3 text-green-600">{message}</p>}
      {error && <p className="mb-3 text-red-600">{error}</p>}

      {officer && (
        <div className="mb-6">
          <p>
            <b>First name:</b> {officer.firstName}
          </p>
          <p>
            <b>Last name:</b> {officer.lastName}
          </p>
          <p>
            <b>Email:</b> {officer.email}
          </p>
          <p>
            <b>Department:</b>{" "}
            {officer.department
              ? `${officer.department.deptNumber} - ${officer.department.name}`
              : "-"}
          </p>
          <p>
            <b>Clearance types:</b>{" "}
            {officer.clearanceTypes.length > 0
              ? officer.clearanceTypes.map((c) => c.name).join(", ")
              : "-"}
          </p>

          <div className="mt-4 flex gap-2">
            <select
              className="border border-gray-400 rounded px-3 py-1"
              value={chosenTypeId}
              onChange={(e) => setChosenTypeId(e.target.value)}
            >
              <option value="">Choose a clearance type</option>
              {allTypes.map((t) => (
                <option key={t.id} value={t.id}>
                  {t.name}
                </option>
              ))}
            </select>
            <button
              className="rounded bg-blue-600 px-3 py-1 text-white"
              onClick={handleAddType}
            >
              Add clearance type
            </button>
          </div>

          <div className="mt-3 flex gap-2">
            <select
              className="border border-gray-400 rounded px-3 py-1"
              value={chosenDeptNumber}
              onChange={(e) => setChosenDeptNumber(e.target.value)}
            >
              <option value="">Choose a free department</option>
              {freeDepts.map((d) => (
                <option key={d.id} value={d.deptNumber}>
                  {`${d.deptNumber} - ${d.name}`}
                </option>
              ))}
            </select>
            <button
              className="rounded bg-blue-600 px-3 py-1 text-white"
              onClick={handleChangeDepartment}
            >
              Change department
            </button>
          </div>
          <h3 className="mb-2 mt-6 text-lg font-semibold">
            Students of this officer
          </h3>
          {students.length === 0 ? (
            <p>No students of this officer.</p>
          ) : (
            <table className="w-full border-collapse text-left">
              <thead>
                <tr className="border-b">
                  <th className="p-2">First name</th>
                  <th className="p-2">Last name</th>
                  <th className="p-2">Reg number</th>
                  <th className="p-2">Email</th>
                  <th className="p-2">Phone</th>
                </tr>
              </thead>
              <tbody>
                {students.map((student) => (
                  <tr key={student.id} className="border-b">
                    <td className="p-2">{student.firstName}</td>
                    <td className="p-2">{student.lastName}</td>
                    <td className="p-2">{student.regNumber}</td>
                    <td className="p-2">{student.email}</td>
                    <td className="p-2">{student.phone}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          )}
        </div>
      )}
    </div>
  );
};

export default OfficerDetailPage;
