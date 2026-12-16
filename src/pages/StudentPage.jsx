import { useEffect, useState } from "react";
import {
  createStudent,
  deleteStudent,
  getAllStudents,
  getAllStudentsByLastName,
  updateStudent,
} from "../services/studentService";
import { readError } from "../api/api";

const emptyForm = {
  firstName: "",
  lastName: "",
  regNumber: "",
  email: "",
  phone: "",
};

const StudentPage = () => {
  const [students, setStudents] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [searchText, setSearchText] = useState("");

  async function loadStudents() {
    try {
      setLoading(true);
      setError("");
      const response = await getAllStudents();
      setStudents(response.data);
    } catch (error) {
      setError(showError(error));
    } finally {
      setLoading(false);
    }
  }

  async function handleSearch() {
    try {
      setLoading(true);
      setError("");
      setMessage("");
      const response = await getAllStudentsByLastName(searchText);
      setStudents(response.data);
    } catch (error) {
      setError(showError(error));
    } finally {
      setLoading(false);
    }
  }

  function handleShowAll() {
    setSearchText("");
    setMessage("");
    loadStudents();
  }

  useEffect(() => {
    loadStudents();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      if (editingId) {
        await updateStudent(editingId, form);
        setMessage("Student updated successfully");
      } else {
        const response = await createStudent(form);
        setMessage(response.data);
      }
      resetForm();
      await loadStudents();
    } catch (error) {
      setError(showError(error));
    }
  }

  function handleEdit(student) {
    setEditingId(student.id);
    setForm({
      firstName: student.firstName,
      lastName: student.lastName,
      regNumber: student.regNumber,
      email: student.email,
      phone: student.phone,
    });
    setMessage("");
    setError("");
  }

  function resetForm() {
    setEditingId(null);
    setForm(emptyForm);
  }

  async function handleDelete(student) {
    if (
      !window.confirm(
        `Delete student ${student.firstName} ${student.lastName}?`,
      )
    )
      return;
    setError("");
    setMessage("");
    try {
      await deleteStudent(student.id);
      setMessage(
        `Student ${student.firstName} ${student.lastName} deleted successfully`,
      );
      if (editingId === student.id) resetForm();
      await loadStudents();
    } catch (error) {
      setError(showError(error));
    }
  }

  function showError(err) {
    if (err.response) {
      const data = err.response.data;
      const text =
        typeof data === "string"
          ? data
          : data?.message || data?.error || "Request failed";
      return err.response.status + ": " + text;
    }
    return readError(err);
  }

  return (
    <div>
      <h2 className="mb-4 text-xl font-semibold">Students</h2>
      {message && <p className="mb-3 text-green-600">{message}</p>}
      {error && <p className="mb-3 text-red-600">{error}</p>}

      <form onSubmit={handleSubmit} className="mb-6 flex flex-wrap gap-2">
        <input
          type="text"
          className="border border-gray-400 rounded px-3 py-1"
          name="firstName"
          placeholder="First name"
          value={form.firstName}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          className="border border-gray-400 rounded px-3 py-1"
          name="lastName"
          placeholder="Last name"
          value={form.lastName}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          className="border border-gray-400 rounded px-3 py-1"
          name="regNumber"
          placeholder="Reg number (24-1234)"
          value={form.regNumber}
          onChange={handleChange}
          required
        />
        <input
          type="email"
          className="border border-gray-400 rounded px-3 py-1"
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
          required
        />
        <input
          type="text"
          className="border border-gray-400 rounded px-3 py-1"
          name="phone"
          placeholder="Phone"
          value={form.phone}
          onChange={handleChange}
          required
        />
        <button
          className="rounded bg-blue-600 px-3 py-1 text-white"
          type="submit"
        >
          {editingId ? "Update" : "Save"}
        </button>
        {editingId && (
          <button
            type="button"
            className="rounded border px-3 py-1"
            onClick={resetForm}
          >
            Cancel
          </button>
        )}
      </form>

      <div className="mb-3 flex gap-2">
        <input
          type="text"
          className="border border-gray-400 rounded px-3 py-1"
          placeholder="Search by last name"
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
        />
        <button
          className="rounded bg-blue-600 px-3 py-1 text-white"
          onClick={handleSearch}
        >
          Search
        </button>
        <button className="border rounded px-3 py-1" onClick={handleShowAll}>
          Show all
        </button>
      </div>
      {loading ? (
        <p>Loading...</p>
      ) : students.length === 0 && !error ? (
        <p>No student found</p>
      ) : (
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b">
              <th className="p-2">First name</th>
              <th className="p-2">Last name</th>
              <th className="p-2">Reg number</th>
              <th className="p-2">Email</th>
              <th className="p-2">Phone</th>
              <th className="p-2">Actions</th>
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
                <td className="flex gap-2 p-2">
                  <button
                    className="rounded border px-2 py-0.5"
                    onClick={() => handleEdit(student)}
                  >
                    Edit
                  </button>
                  <button
                    className="rounded border border-red-400 px-2 py-0.5 text-red-600"
                    onClick={() => handleDelete(student)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {students.length === 0 && !error && (
              <tr>
                <td className="p-2" colSpan={6}>
                  No students yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default StudentPage;
