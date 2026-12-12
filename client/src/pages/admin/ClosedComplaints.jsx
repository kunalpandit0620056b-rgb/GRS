import API_URL from "../../config/api";
import React, { useEffect, useMemo, useState } from "react";
import "./PendingComplaints.css";

const COMPLAINT_API = API_URL + "/api/complaint";

function ClosedComplaints() {
  const [complaints, setComplaints] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedComplaint, setSelectedComplaint] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(false);

  const fetchComplaints = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await fetch(`${COMPLAINT_API}/closed`);
      const data = await response.json();

      if (!response.ok || data.msg === "Server Error") {
        throw new Error(data.msg || "Unable to fetch closed complaints.");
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

  const getName = (value) => {
    if (!value) return "Not available";

    return typeof value === "object"
      ? value.name || value.title || "Not available"
      : String(value);
  };

  const formatDate = (value) => {
    if (!value) return "N/A";

    const date = new Date(value);

    if (Number.isNaN(date.getTime())) return "N/A";

    return date.toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
    });
  };

  const filteredComplaints = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return complaints;

    return complaints.filter((item) =>
      [
        item.studentName,
        item.description,
        item._id,
        getName(item.college),
        getName(item.complaintType),
      ].some((value) => String(value || "").toLowerCase().includes(query))
    );
  }, [complaints, search]);

  const deleteComplaint = async (id) => {
    const confirmed = window.confirm(
      "Are you sure you want to permanently delete this complaint? This action cannot be undone."
    );

    if (!confirmed) return;

    try {
      setDeleting(true);
      setError("");

      const response = await fetch(`${COMPLAINT_API}/${id}`, {
        method: "DELETE",
      });

      const data = await response.json();

      if (!response.ok || data.msg === "Server Error") {
        throw new Error(data.msg || "Unable to delete complaint.");
      }

      setSelectedComplaint(null);
      await fetchComplaints();

      window.alert("Complaint deleted successfully.");
    } catch (err) {
      window.alert(err.message || "Something went wrong.");
    } finally {
      setDeleting(false);
    }
  };

  return (
    <div className="pc-page">
      <div className="pc-header">
        <div>
          <h2>Closed Complaints</h2>
          <p>View and manage all successfully closed complaints.</p>
        </div>

        <button
          className="pc-refresh-btn"
          onClick={fetchComplaints}
          disabled={loading || deleting}
        >
          â†» Refresh
        </button>
      </div>

      <div className="pc-stats">
        <div className="pc-stat-card">
          <div className="pc-stat-icon">âœ…</div>
          <div>
            <p>Closed Complaints</p>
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
            <h3>Closed Complaint Records</h3>
            <p>All complaints marked as closed</p>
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
              ? "No closed complaints found."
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
                      <span className="pc-status">Closed</span>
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
          onClick={() => !deleting && setSelectedComplaint(null)}
        >
          <div className="pc-modal" onClick={(e) => e.stopPropagation()}>
            <div className="pc-modal-header">
              <div>
                <h3>Closed Complaint Details</h3>
                <p>Complete student complaint information</p>
              </div>

              <button
                className="pc-close-btn"
                disabled={deleting}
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
                  <span className="pc-status">Closed</span>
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
                className="pc-close-complaint-btn"
                disabled={deleting}
                onClick={() => deleteComplaint(selectedComplaint._id)}
              >
                {deleting ? "Deleting..." : "Delete Complaint"}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default ClosedComplaints;
