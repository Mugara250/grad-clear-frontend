import { useEffect, useState } from "react";
import {
  createDepartment,
  deleteDepartment,
  getAllDepartments,
  getFreeDepartments,
  updateDepartment,
} from "../services/departmentService";
import { readError } from "../api/api";

const emptyForm = { deptNumber: "", name: "" };

const DepartmentPage = () => {
  const [departments, setDepartments] = useState([]);
  const [view, setView] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  async function loadDepartments(which = view) {
    try {
      setLoading(true);
      setError("");
      const response =
        which === "free"
          ? await getFreeDepartments()
          : await getAllDepartments();
      setDepartments(response.data);
    } catch (error) {
      setError(readError(error));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDepartments("all");
  }, []);

  function showView(which) {
    setView(which);
    setMessage("");
    loadDepartments(which);
  }

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setMessage("");

    const data = { deptNumber: Number(form.deptNumber), name: form.name };

    try {
      if (editingId) {
        await updateDepartment(editingId, data);
        setMessage("Department updated successfully");
      } else {
        const response = await createDepartment(data);
        setMessage(response.data);
      }
      resetForm();
      await loadDepartments();
    } catch (error) {
      setError(readError(error));
    }
  }

  function handleEdit(dept) {
    setEditingId(dept.id);
    setForm({ deptNumber: String(dept.deptNumber), name: dept.name });
    setMessage("");
    setError("");
  }

  function resetForm() {
    setEditingId(null);
    setForm(emptyForm);
  }

  async function handleDelete(dept) {
    if (!window.confirm(`Delete department ${dept.deptNumber} - ${dept.name}?`))
      return;
    setError("");
    setMessage("");
    try {
      const response = await deleteDepartment(dept.id);
      setMessage(
        `Department ${dept.deptNumber} - ${dept.name} deleted successfully`,
      );
      if (editingId === dept.id) resetForm();
      await loadDepartments();
    } catch (error) {
      setError(readError(error));
    }
  }

  return (
    <div>
      <h2 className="mb-4 text-xl font-semibold">Departments</h2>

      {message && <p className="mb-3 text-green-600">{message}</p>}
      {error && <p className="mb-3 text-red-600">{error}</p>}

      <form onSubmit={handleSubmit} className="mb-6 flex flex-wrap gap-2">
        <input
          className="border border-gray-400 rounded px-3 py-1"
          type="number"
          name="deptNumber"
          placeholder="Department number"
          value={form.deptNumber}
          onChange={handleChange}
          required
        />
        <input
          className="border border-gray-400 rounded px-3 py-1"
          type="text"
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
          required
        />
        <button
          type="submit"
          className="rounded bg-blue-600 px-3 py-1 text-white"
        >
          {editingId ? "Update" : "Save"}
        </button>
        {editingId && (
          <button
            className="rounded border px-3 py-1"
            type="button"
            onClick={resetForm}
          >
            Cancel
          </button>
        )}
      </form>

      <div className="mb-3 flex gap-2">
        <button
          className={`rounded border px-3 py-1 ${view === "all" ? "bg-gray-800 text-white" : ""}`}
          onClick={() => showView("all")}
        >
          All Departments
        </button>
        <button
          className={`rounded border px-3 py-1 ${view === "free" ? "bg-gray-800 text-white" : ""}`}
          onClick={() => showView("free")}
        >
          Free Departments
        </button>
      </div>

      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b">
              <th className="p-2">Number</th>
              <th className="p-2">Name</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {departments.map((dept) => (
              <tr key={dept.id} className="border-b">
                <td className="p-2">{dept.deptNumber}</td>
                <td className="p-2">{dept.name}</td>
                <td className="flex gap-2 p-2">
                  <button
                    className="rounded border px-2 py-0.5"
                    onClick={() => handleEdit(dept)}
                  >
                    Edit
                  </button>
                  <button
                    className="rounded border border-red-400 px-2 py-0.5 text-red-600"
                    onClick={() => handleDelete(dept)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {departments.length === 0 && !error && (
              <tr>
                <td className="p-2" colSpan={3}>
                  No departments to show
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default DepartmentPage;
