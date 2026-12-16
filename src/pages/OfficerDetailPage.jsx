import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { getOfficerById } from "../services/officerService";
import { getStudentsOfOfficer } from "../services/studentService";
import showError from "../utilities/showError";

const OfficerDetailPage = () => {
  const id = window.location.pathname.split("/").pop();
  const [officer, setOfficer] = useState(null);
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  async function loadData() {
    try {
      setLoading(true);
      setError("");
      setOfficer(null);

      const officerResponse = await getOfficerById(id);
      setOfficer(officerResponse.data);

      const studentsResponse = await getStudentsOfOfficer(id);
      setStudents(studentsResponse.data);
    } catch (error) {
      setError(showError(error));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadData();
  }, [id]);
  return (
    <div>
      <Link className="text-blue-600 underline" to="/officers">
        Back to officers
      </Link>
      <h2 className="my-4 text-xl font-semibold">Officer details</h2>

      {loading && <p>Loading...</p>}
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
