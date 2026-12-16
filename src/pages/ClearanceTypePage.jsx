import React, { useEffect, useState } from "react";
import {
  createClearanceType,
  deleteClearanceType,
  getAllClearanceTypes,
  updateClearanceType,
} from "../services/clearanceTypeService";
import showError from "../utilities/showError";

const ClearanceTypePage = () => {
  const [types, setTypes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [name, setName] = useState("");
  const [editingId, setEditingId] = useState(null);

  async function loadTypes() {
    try {
      setLoading(true);
      setError("");
      const response = await getAllClearanceTypes();
      setTypes(response.data);
    } catch (error) {
      setError(showError(error));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadTypes();
  }, []);

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setMessage("");

    try {
      if (editingId) {
        await updateClearanceType(editingId, { name });
        setMessage("Clearance type updated successfully");
      } else {
        const response = await createClearanceType({ name });

        setMessage(response.data);
      }
      resetForm();
      await loadTypes();
    } catch (error) {
      setMessage(showError(error));
    }
  }

  function handleEdit(type) {
    setEditingId(type.id);
    setName(type.name);
    setMessage("");
    setError("");
  }

  function resetForm() {
    setEditingId(null);
    setName("");
  }

  async function handleDelete(type) {
    if (!window.confirm(`Delete clearance type "${type.name}" ?`)) return;
    setError("");
    setMessage("");
    try {
      await deleteClearanceType(type.id);
      setMessage(`Clearance type "${type.name}" deleted successfully`);
      if (editingId === type.id) resetForm();
      await loadTypes();
    } catch (error) {
      setError(showError(error));
    }
  }
  return (
    <div>
      <h2 className="mb-4 text-xl font-semibold">Clearance types</h2>
      {message && <p className="mb-3 text-green-600">{message}</p>}
      {error && <p className="mb-3 text-red-600">{error}</p>}

      <form onSubmit={handleSubmit} className="mb-6 flex gap-2">
        <input
          type="text"
          className="rounded border px-3 py-1"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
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
            className="rounded border px-3 py-1"
            type="button"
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
              <th className="p-2">Name</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {types.map((type) => (
              <tr key={type.id} className="border-b">
                <td className="p-2">{type.name}</td>
                <td className="flex gap-2 p-2">
                  <button
                    className="rounded border px-2 py-0.5"
                    onClick={() => handleEdit(type)}
                  >
                    Edit
                  </button>
                  <button
                    className="rounded border border-red-400 px-2 py-0.5 text-red-600"
                    onClick={() => handleDelete(type)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
            {types.length === 0 && !error && (
              <tr>
                <td className="p-2" colSpan={2}>
                  No clearance types yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default ClearanceTypePage;
