import API_URL from "../../config/api";
import React, { useEffect, useMemo, useState } from "react";
import "./PendingComplaints.css";

const COMPLAINT_API = API_URL + "/api/complaint";

function PendingComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updating, setUpdating] = useState(false);

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${COMPLAINT_API}/pending`);
      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.msg || "Unable to fetch complaints.");
      }

      if (data.msg === "Server Error") {
        throw new Error("Server error while fetching complaints.");
      }

      setComplaints(Array.isArray(data.complaint) ? data.complaint : []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchComplaints();
  }, []);

  const filteredComplaints = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return complaints;

    return complaints.filter((item) => {
      return (
        (item.studentName || "").toLowerCase().includes(query) ||
        (item.description || "").toLowerCase().includes(query) ||
        (item._id || "").toLowerCase().includes(query) ||
        getName(item.college).toLowerCase().includes(query) ||
        getName(item.complaintType).toLowerCase().includes(query)
      );
    });
  }, [complaints, search]);

  function getName(value) {
    if (!value) return "Not available";

    return typeof value === "object"
      ? value.name || value.title || "Not available"
      : String(value);
  }

  function formatDate(value) {
    if (!value) return "N/A";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "N/A";

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  }

  const updateStatus = async (id, status) => {
    const confirmed = window.confirm(
      `Are you sure you want to mark this complaint as ${status}?`
    );

    if (!confirmed) return;

    try {
      setUpdating(true);
      setError("");

      const response = await fetch(`${COMPLAINT_API}/${id}`, {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ status }),
      });

      const data = await response.json();

      if (!response.ok || data.msg === "Server Error") {
        throw new Error(data.msg || "Complaint status update failed.");
      }

      setSelectedComplaint(null);
      await fetchComplaints();

      window.alert("Complaint status updated successfully.");
    } catch (err) {
      window.alert(err.message || "Unable to update complaint.");
    } finally {
      setUpdating(false);
    }
  };

  return (
    <div className="pc-page">
      <div className="pc-header">
        <div>
          <h2>Pending Complaints</h2>
          <p>Manage and review student complaints.</p>
        </div>

        <button
          className="pc-refresh-btn"
          onClick={fetchComplaints}
          disabled={loading || updating}
        >
          â†» Refresh
        </button>
      </div>

      <div className="pc-stats">
        <div className="pc-stat-card">
          <div className="pc-stat-icon">ðŸ“‹</div>
          <div>
            <p>Pending Complaints</p>
            <h3>{complaints.length}</h3>
          </div>
        </div>

        <div className="pc-stat-card">
          <div className="pc-stat-icon">ðŸ”</div>
          <div>
            <p>Matching Results</p>
            <h3>{filteredComplaints.length}</h3>
          </div>
        </div>
      </div>

      <div className="pc-table-card">
        <div className="pc-table-header">
          <div>
            <h3>Complaint Records</h3>
            <p>All currently pending complaints</p>
          </div>

          <input
            type="text"
            placeholder="Search student, description or ID..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading ? (
          <div className="pc-message">Loading complaints...</div>
        ) : error ? (
          <div className="pc-message pc-error">
            {error}
            <button onClick={fetchComplaints}>Retry</button>
          </div>
        ) : filteredComplaints.length === 0 ? (
          <div className="pc-message">
            {complaints.length === 0
              ? "No pending complaints found."
              : "No matching complaints found."}
          </div>
        ) : (
          <div className="pc-table-wrapper">
            <table className="pc-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Student Name</th>
                  <th>College</th>
                  <th>Complaint Type</th>
                  <th>Date</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredComplaints.map((item, index) => (
                  <tr key={item._id}>
                    <td>{index + 1}</td>
                    <td className="pc-student">
                      {item.studentName || "N/A"}
                    </td>
                    <td>{getName(item.college)}</td>
                    <td>{getName(item.complaintType)}</td>
                    <td>{formatDate(item.createdAt)}</td>
                    <td>
                      <span className="pc-status">Pending</span>
                    </td>
                    <td>
                      <button
                        className="pc-view-btn"
                        onClick={() => setSelectedComplaint(item)}
                      >
                        View Details
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {selectedComplaint && (
        <div
          className="pc-modal-overlay"
          onClick={() => !updating && setSelectedComplaint(null)}
        >
          <div
            className="pc-modal"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="pc-modal-header">
              <div>
                <h3>Complaint Details</h3>
                <p>Complete student complaint information</p>
              </div>

              <button
                className="pc-close-btn"
                disabled={updating}
                onClick={() => setSelectedComplaint(null)}
              >
                Ã—
              </button>
            </div>

            <div className="pc-details-grid">
              <div>
                <label>Student Name</label>
                <p>{selectedComplaint.studentName || "N/A"}</p>
              </div>

              <div>
                <label>College</label>
                <p>{getName(selectedComplaint.college)}</p>
              </div>

              <div>
                <label>Session</label>
                <p>{getName(selectedComplaint.session)}</p>
              </div>

              <div>
                <label>Complaint Type</label>
                <p>{getName(selectedComplaint.complaintType)}</p>
              </div>

              <div>
                <label>Submission Date</label>
                <p>{formatDate(selectedComplaint.createdAt)}</p>
              </div>

              <div>
                <label>Current Status</label>
                <p>
                  <span className="pc-status">Pending</span>
                </p>
              </div>

              <div>
                <label>Complaint ID</label>
                <p>{selectedComplaint._id}</p>
              </div>
            </div>

            <div className="pc-description">
              <label>Complaint Description</label>
              <p>{selectedComplaint.description || "No description available."}</p>
            </div>

            {selectedComplaint.document && (
              <div className="pc-document">
                <label>Attached Document</label>
                <a
                  href={selectedComplaint.document}
                  target="_blank"
                  rel="noreferrer"
                >
                  View Attached Document â†—
                </a>
              </div>
            )}

            <div className="pc-modal-actions">
              <button
                className="pc-process-btn"
                disabled={updating}
                onClick={() =>
                  updateStatus(selectedComplaint._id, "Not Processed")
                }
              >
                {updating ? "Updating..." : "Move to Not Processed"}
              </button>

              <button
                className="pc-close-complaint-btn"
                disabled={updating}
                onClick={() =>
                  updateStatus(selectedComplaint._id, "Closed")
                }
              >
                {updating ? "Updating..." : "Close Complaint"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default PendingComplaints;
