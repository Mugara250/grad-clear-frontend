import { useEffect, useState } from "react";
import {
  changeClearanceRequestStatus,
  deleteClearanceRequest,
  getAllClearanceRequests,
  getClearanceRequestsByStatus,
} from "../services/clearanceRequestService";
import showError from "../utilities/showError";
import { Link } from "react-router";

const statusColors = {
  PENDING: "text-orange-500",
  UNDER_REVIEW: "text-blue-600",
  APPROVED: "text-green-600",
  REJECTED: "text-red-600",
};

const nextStatuses = {
  PENDING: ["UNDER_REVIEW", "REJECTED"],
  UNDER_REVIEW: ["APPROVED", "REJECTED"],
};

const ClearanceRequestPage = () => {
  const [requests, setRequests] = useState([]);
  const [status, setStatus] = useState("All");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function loadRequests() {
    try {
      setLoading(true);
      setError("");
      const response =
        status === "All"
          ? await getAllClearanceRequests()
          : await getClearanceRequestsByStatus(status);
      setRequests(response.data);
    } catch (err) {
      setError(showError(err));
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    loadRequests();
  }, [status]);

  async function handleChangeStatus(e, newStatus) {
    setError("");
    setMessage("");
    try {
      const response = await changeClearanceRequestStatus(e.id, newStatus);
      setMessage(response.data || "Status updated successfully");
      await loadRequests();
    } catch (err) {
      setError(showError(err));
    }
  }

  async function handleDelete(e) {
    if (!window.confirm(`Delete the clearance request of ${e.requestDate}?`))
      return;
    setError("");
    setMessage("");
    try {
      const response = await deleteClearanceRequest(e.id);
      setMessage(response.data || "Clearance request deleted successfully");
      await loadRequests();
    } catch (err) {
      setError(showError(err));
    }
  }

  return (
    <div>
      <h2 className="mb-4 text-xl font-semibold">Clearance requests</h2>

      <div className="mb-4 flex items-center gap-4">
        <select
          className="border border-gray-400 rounded px-3 py-1"
          value={status}
          onChange={(e) => setStatus(e.target.value)}
        >
          <option value="All">All</option>
          <option value="PENDING">PENDING</option>
          <option value="UNDER_REVIEW">UNDER_REVIEW</option>
          <option value="APPROVED">APPROVED</option>
          <option value="REJECTED">REJECTED</option>
        </select>
        <Link className="text-blue-600 underline" to="/clearance-requests/new">
          + New clearance request
        </Link>
      </div>

      {message && <p className="mb-3 text-green-600">{message}</p>}
      {error && <p className="mb-3 text-red-600">{error}</p>}

      {loading ? (
        <p>Loading...</p>
      ) : requests.length === 0 && !error ? (
        <p>No clearance requests found</p>
      ) : (
        <table className="w-full border-collapse text-left">
          <thead>
            <tr className="border-b">
              <th className="p-2">Request date</th>
              <th className="p-2">Student</th>
              <th className="p-2">Officer</th>
              <th className="p-2">Reason</th>
              <th className="p-2">Status</th>
              <th className="p-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {requests.map((request) => (
              <tr key={request.id} className="border-b">
                <td className="p-2">
                  <Link
                    className="text-blue-600 underline"
                    to={`/clearance-requests/${request.id}`}
                  >
                    {request.requestDate}
                  </Link>
                </td>
                <td className="p-2">
                  {request.student ? request.student.firstName : "-"}
                </td>
                <td className="p-2">
                  {request.officer ? request.officer.firstName : "-"}
                </td>
                <td className="p-2">{request.reason}</td>
                <td
                  className={`p-2 font-semibold ${statusColors[request.status] || ""}`}
                >
                  {request.status}
                </td>
                <td className="flex flex-wrap gap-2 p-2">
                  {(nextStatuses[request.status] || []).map((next) => (
                    <button
                      key={next}
                      className={`rounded border px-2 py-0.5 ${statusColors[next]}`}
                      onClick={() => handleChangeStatus(request, next)}
                    >
                      {next}
                    </button>
                  ))}
                  <button
                    className="rounded border border-red-400 px-2 py-0.5 text-red-600"
                    onClick={() => handleDelete(request)}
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

export default ClearanceRequestPage;
