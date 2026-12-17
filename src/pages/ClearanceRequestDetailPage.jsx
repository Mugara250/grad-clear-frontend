import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { getClearanceRequestById } from "../services/clearanceRequestService";
import showError from "../utilities/showError";
import { createClearanceDocument } from "../services/clearanceDocumentService";

const statusColors = {
  PENDING: "text-orange-500",
  UNDER_REVIEW: "text-blue-600",
  APPROVED: "text-green-600",
  REJECTED: "text-red-600",
};

const emptyForm = { documentName: "", remarks: "", copies: "" };
const ClearanceRequestDetailPage = () => {
  const { id } = useParams();

  const [request, setRequest] = useState(null);
  const [form, setForm] = useState(emptyForm);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function loadRequest() {
    try {
      setLoading(true);
      setError("");
      const response = await getClearanceRequestById(id);
      setRequest(response.data);
    } catch (err) {
      setError(showError(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRequest();
  }, [id]);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    setError("");
    setMessage("");
    try {
      const response = await createClearanceDocument(
        {
          documentName: form.documentName,
          remarks: form.remarks,
          copies: Number(form.copies),
        },
        id,
      );
      setMessage(response.data);
      setForm(emptyForm);
    } catch (err) {
      setError(showError(err));
    }
  }

  return (
    <div>
      <Link className="text-blue-600 underline" to="/clearance-requests">
        Back to clearance requests
      </Link>

      <h2 className="my-4 text-xl font-semibold">Clearance request</h2>

      {loading && <p>Loading...</p>}
      {message && <p className="mb-3 text-green-600">{message}</p>}
      {error && <p className="mb-3 text-red-600">{error}</p>}

      {request && (
        <div>
          <p>
            <b>Request date:</b> {request.requestDate}
          </p>
          <p>
            <b>Student:</b>
            {request.student
              ? `${request.student.firstName} ${request.student.lastName} (${request.student.regNumber})`
              : "-"}
          </p>
          <p>
            <b>Officer:</b>
            {request.officer
              ? `${request.officer.firstName} ${request.officer.lastName}`
              : "-"}
          </p>
          <p>
            <b>Reason:</b> {request.reason}
          </p>
          <p>
            <b>Status:</b>
            <span
              className={`font-semibold ${statusColors[request.status] || ""}`}
            >
              {request.status}
            </span>
          </p>

          {request.student && (
            <p className="mt-3">
              <Link
                className="text-blue-600 underline"
                to={`/students/${request.student.regNumber}/clearance-documents`}
              >
                See all the clearance documents of this student
              </Link>
            </p>
          )}

          <h3 className="mb-2 mt-6 text-lg font-semibold">
            Clearance document
          </h3>

          {request.status === "APPROVED" ? (
            <form
              onSubmit={handleSubmit}
              className="flex max-w-md flex-col gap-3"
            >
              <input
                className="border border-gray-400 rounded px-3 py-1"
                name="documentName"
                placeholder="Document name"
                value={form.documentName}
                onChange={handleChange}
                required
              />
              <input
                className="border border-gray-400 rounded px-3 py-1"
                name="remarks"
                placeholder="Remarks"
                value={form.remarks}
                onChange={handleChange}
                required
              />
              <input
                className="border border-gray-400 rounded px-3 py-1"
                type="number"
                name="copies"
                placeholder="Copies"
                value={form.copies}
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
          ) : (
            <p>Clearance documents are only for APPROVED clearance requests</p>
          )}
        </div>
      )}
    </div>
  );
};

export default ClearanceRequestDetailPage;
