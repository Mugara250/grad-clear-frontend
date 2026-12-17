import { useEffect, useState } from "react";
import { getAllStudents } from "../services/studentService";
import { getAllOfficers } from "../services/officerService";
import showError from "../utilities/showError";
import { createClearanceRequest } from "../services/clearanceRequestService";

const emptyForm = { studentId: "", officerId: "", requestDate: "", reason: "" };

const ClearanceRequestFormPage = () => {
  const [students, setStudents] = useState([]);
  const [officers, setOfficers] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [error, setError] = useState("");

  async function loadOptions() {
    try {
      const studentsResponse = await getAllStudents();
      setStudents(studentsResponse.data);
      const officersResponse = await getAllOfficers();
      setOfficers(officersResponse.data);
    } catch (err) {
      setError(showError(err));
    }
  }

  useEffect(() => {
    loadOptions();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    try {
      await createClearanceRequest({
        requestDate: form.requestDate,
        reason: form.reason,
        student: { id: form.studentId },
        officer: { id: form.officerId },
      });
      window.location.href = "/clearance-requests";
    } catch (err) {
      setError(showError(err));
    }
  }
  return (
    <div>
      <h2 className="mb-4 text-xl font-semibold">New clearance request</h2>

      {error && <p className="mb-3 text-red-600">{error}</p>}

      <form onSubmit={handleSubmit} className="flex max-w-md flex-col gap-3">
        <select
          className="border border-gray-400 rounded px-3 py-1"
          name="studentId"
          value={form.studentId}
          onChange={handleChange}
          required
        >
          <option value="">Choose a student</option>
          {students.map((s) => (
            <option key={s.id} value={s.id}>
              {s.firstName} {s.lastName} ({s.regNumber})
            </option>
          ))}
        </select>

        <select
          className="border border-gray-400 rounded px-3 py-1"
          name="officerId"
          value={form.officerId}
          onChange={handleChange}
          required
        >
          <option value="">Choose an officer</option>
          {officers.map((o) => (
            <option key={o.id} value={o.id}>
              {o.firstName} {o.lastName}
            </option>
          ))}
        </select>

        <input
          className="border border-gray-400 rounded px-3 py-1"
          type="date"
          name="requestDate"
          value={form.requestDate}
          onChange={handleChange}
          required
        />

        <input
          className="border border-gray-400 rounded px-3 py-1"
          name="reason"
          placeholder="Reason"
          value={form.reason}
          onChange={handleChange}
          required
        />

        <button
          className="w-fit rounded bg-blue-600 px-3 py-1 text-white"
          type="submit"
        >
          Save
        </button>
      </form>
    </div>
  );
};

export default ClearanceRequestFormPage;
