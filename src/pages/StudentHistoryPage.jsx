import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import {
  deleteClearanceDocument,
  getDocumentsOfStudent,
} from "../services/clearanceDocumentService";
import showError from "../utilities/showError";

const StudentHistoryPage = () => {
  const { regNumber } = useParams();

  const [documents, setDocuments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function loadDocuments() {
    try {
      setLoading(true);
      setError("");
      const response = await getDocumentsOfStudent(regNumber);
      setDocuments(response.data);
    } catch (err) {
      setError(showError(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadDocuments();
  }, [regNumber]);

  async function handleDelete(d) {
    if (!window.confirm(`Delete the clearance document "${d.documentName}"?`))
      return;
    setError("");
    setMessage("");
    try {
      const response = await deleteClearanceDocument(d.id);
      setMessage(response.data || "Clearance document deleted successfully");
      await loadDocuments();
    } catch (err) {
      setError(showError(err));
    }
  }

  return (
    <div>
      <Link className="text-blue-600 underline" to="/students">
        Back to students
      </Link>

      <h2 className="my-4 text-xl font-semibold">
        Clearance documents of {regNumber}
      </h2>

      {message && <p className="mb-3 text-green-600">{message}</p>}
      {error && <p className="mb-3 text-red-600">{error}</p>}

      {loading ? (
        <p>Loading...</p>
      ) : documents.length === 0 && !error ? (
        <p>No clearance document yet</p>
      ) : (
        <table>
          <thead>
            <tr className="border-b">
              <th className="p-2">Issued date</th>
              <th className="p-2">Document name</th>
              <th className="p-2">Remark</th>
              <th className="p-2">Copies</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {documents.map((d) => (
              <tr key={d.id} className="border-b">
                <td className="p-2">{d.issuedDate}</td>
                <td className="p-2">{d.documentName}</td>
                <td className="p-2">{d.remarks}</td>
                <td className="p-2">{d.copies}</td>
                <td className="p-2">
                  <button
                    className="rounded border border-red-400 px-2 py-0.5 text-red-600"
                    onClick={() => handleDelete(d)}
                  >
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
};

export default StudentHistoryPage;
