import { useEffect, useState } from "react";
import {
  createOfficer,
  deleteOfficer,
  getAllOfficers,
  updateOfficer,
} from "../services/officerService";
import showError from "../utilities/showError";
import { Link } from "react-router";

const emptyForm = { firstName: "", lastName: "", email: "" };

const OfficerPage = () => {
  const [officers, setOfficers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);

  async function loadOfficers() {
    try {
      setLoading(true);
      setError("");
      const response = await getAllOfficers();
      setOfficers(response.data);
    } catch (error) {
      setError(showError(error));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadOfficers();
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
        await updateOfficer(editingId, form);
        setMessage("Officer updated successfully");
      } else {
        const response = await createOfficer(form);
        setMessage(response.data);
      }
      resetForm();
      await loadOfficers();
    } catch (error) {
      setError(showError(error));
    }
  }

  function handleEdit(officer) {
    setEditingId(officer.id);
    setForm({
      firstName: officer.firstName,
      lastName: officer.lastName,
      email: officer.email,
    });
    setMessage("");
    setError("");
  }

  function resetForm() {
    setEditingId(null);
    setForm(emptyForm);
  }

  async function handleDelete(officer) {
    if (
      !window.confirm(
        `Delete officer ${officer.firstName} ${officer.lastName}?`,
      )
    )
      return;
    setError("");
    setMessage("");
    try {
      await deleteOfficer(officer.id);
      setMessage(
        `Officer ${officer.firstName} ${officer.lastName} deleted successfully`,
      );
      if (editingId === officer.id) resetForm();
      await loadOfficers();
    } catch (error) {
      setError(showError(error));
    }
  }

  return (
    <div>
      <h2 className="mb-4 text-xl font-semibold">Officers</h2>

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
          type="email"
          className="border border-gray-400 rounded px-3 py-1"
          name="email"
          placeholder="Email"
          value={form.email}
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
      {loading ? (
        <p>Loading...</p>
      ) : (
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b">
              <th className="p-2">First name</th>
              <th className="p-2">Last name</th>
              <th className="p-2">Email</th>
              <th className="p-2">Department</th>
              <th className="p-2">Clearance types</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {officers.map((officer) => (
              <tr key={officer.id} className="border-b">
                <td className="p-2">
                  <Link
                    className="text-blue-600 underline"
                    to={`/officers/${officer.id}`}
                  >
                    {officer.firstName}
                  </Link>
                </td>
                <td className="p-2">{officer.lastName}</td>
                <td className="p-2">{officer.email}</td>
                <td className="p-2">
                  {officer.department ? officer.department.deptNumber : "-"}
                </td>
                <td className="p-2">
                  {officer.clearanceTypes.length > 0
                    ? officer.clearanceTypes.map((c) => c.name).join(", ")
                    : "-"}
                </td>
                <td className="flex gap-2 p-2">
                  <button
                    className="rounded border px-2 py-0.5"
                    onClick={() => handleEdit(officer)}
                  >
                    Edit
                  </button>
                  <button
                    className="rounded border border-red-400 px-2 py-0.5 text-red-600"
                    onClick={() => handleDelete(officer)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {officers.length === 0 && !error && (
              <tr>
                <td className="p-2" colSpan={6}>
                  No officers yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default OfficerPage;
