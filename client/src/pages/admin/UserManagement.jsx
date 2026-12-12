import API_URL from "../../config/api";
import React, { useEffect, useMemo, useState } from "react";
import "./UserManagement.css";

const USER_API = API_URL + "/api/user";

function UserManagement({ blockedOnly = false }) {
  const [users, setUsers] = useState([]);
  const [search, setSearch] = useState("");
  const [selectedUser, setSelectedUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [updatingId, setUpdatingId] = useState("");

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        throw new Error("Admin token not found. Please login again.");
      }

      const endpoint = blockedOnly ? "/admin/blocked" : "/admin/all";

      const response = await fetch(`${USER_API}${endpoint}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.msg || "Unable to fetch users.");
      }

      setUsers(Array.isArray(data.users) ? data.users : []);
    } catch (err) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, [blockedOnly]);

  const getValue = (value) => {
    if (!value) return "N/A";

    if (typeof value === "object") {
      return value.name || value.title || value._id || "N/A";
    }

    return String(value);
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

  const filteredUsers = useMemo(() => {
    const query = search.trim().toLowerCase();

    if (!query) return users;

    return users.filter((user) =>
      [
        user.fullName,
        user.email,
        user.mobile,
        user.enrollement,
        user.course,
        getValue(user.college),
      ].some((value) => String(value || "").toLowerCase().includes(query))
    );
  }, [users, search]);

  const updateUserStatus = async (user, status) => {
    const action = status === "blocked" ? "block" : "unblock";

    const confirmed = window.confirm(
      `Are you sure you want to ${action} ${user.fullName}?`
    );

    if (!confirmed) return;

    try {
      setUpdatingId(user._id);
      setError("");

      const token = localStorage.getItem("token");

      const response = await fetch(
        `${USER_API}/admin/block/${user._id}`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({ status }),
        }
      );

      const data = await response.json();

      if (!response.ok || !data.success) {
        throw new Error(data.msg || "Unable to update user status.");
      }

      setSelectedUser(null);
      await fetchUsers();

      window.alert(data.msg || "User status updated successfully.");
    } catch (err) {
      window.alert(err.message || "Something went wrong.");
    } finally {
      setUpdatingId("");
    }
  };

  const activeCount = users.filter(
    (user) => user.status === "active"
  ).length;

  const blockedCount = users.filter(
    (user) => user.status === "blocked"
  ).length;

  return (
    <div className="um-page">
      <div className="um-header">
        <div>
          <h2>{blockedOnly ? "Blocked Users" : "User Management"}</h2>
          <p>
            {blockedOnly
              ? "Review and manage blocked student accounts."
              : "Manage registered student accounts."}
          </p>
        </div>

        <button
          className="um-refresh-btn"
          onClick={fetchUsers}
          disabled={loading || Boolean(updatingId)}
        >
          â†» Refresh
        </button>
      </div>

      <div className="um-stats">
        <div className="um-stat-card">
          <div className="um-stat-icon">ðŸ‘¥</div>
          <div>
            <p>{blockedOnly ? "Blocked Users" : "Total Users"}</p>
            <h3>{users.length}</h3>
          </div>
        </div>

        {!blockedOnly && (
          <div className="um-stat-card">
            <div className="um-stat-icon">âœ“</div>
            <div>
              <p>Active Users</p>
              <h3>{activeCount}</h3>
            </div>
          </div>
        )}

        <div className="um-stat-card">
          <div className="um-stat-icon">ðŸ”’</div>
          <div>
            <p>{blockedOnly ? "Matching Results" : "Blocked Users"}</p>
            <h3>{blockedOnly ? filteredUsers.length : blockedCount}</h3>
          </div>
        </div>
      </div>

      <div className="um-table-card">
        <div className="um-table-header">
          <div>
            <h3>{blockedOnly ? "Blocked Accounts" : "Student Records"}</h3>
            <p>
              {blockedOnly
                ? "Students whose accounts are currently blocked."
                : "All registered student accounts."}
            </p>
          </div>

          <input
            type="text"
            placeholder="Search name, email, mobile or enrollment..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>

        {loading ? (
          <div className="um-message">Loading users...</div>
        ) : error ? (
          <div className="um-message um-error">
            {error}
            <button onClick={fetchUsers}>Retry</button>
          </div>
        ) : filteredUsers.length === 0 ? (
          <div className="um-message">
            {users.length === 0
              ? blockedOnly
                ? "No blocked users found."
                : "No registered users found."
              : "No matching users found."}
          </div>
        ) : (
          <div className="um-table-wrapper">
            <table className="um-table">
              <thead>
                <tr>
                  <th>#</th>
                  <th>Student Name</th>
                  <th>Email</th>
                  <th>Mobile</th>
                  <th>Enrollment</th>
                  <th>Status</th>
                  <th>Action</th>
                </tr>
              </thead>

              <tbody>
                {filteredUsers.map((user, index) => (
                  <tr key={user._id}>
                    <td>{index + 1}</td>
                    <td className="um-student">{user.fullName || "N/A"}</td>
                    <td>{user.email || "N/A"}</td>
                    <td>{user.mobile || "N/A"}</td>
                    <td>{user.enrollement || "N/A"}</td>
                    <td>
                      <span
                        className={`um-status ${
                          user.status === "blocked"
                            ? "um-status-blocked"
                            : "um-status-active"
                        }`}
                      >
                        {user.status || "active"}
                      </span>
                    </td>
                    <td>
                      <button
                        className="um-view-btn"
                        onClick={() => setSelectedUser(user)}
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

      {selectedUser && (
        <div
          className="um-modal-overlay"
          onClick={() => !updatingId && setSelectedUser(null)}
        >
          <div className="um-modal" onClick={(e) => e.stopPropagation()}>
            <div className="um-modal-header">
              <div>
                <h3>Student Details</h3>
                <p>Complete registered student information</p>
              </div>

              <button
                className="um-close-btn"
                disabled={Boolean(updatingId)}
                onClick={() => setSelectedUser(null)}
              >
                Ã—
              </button>
            </div>

            <div className="um-details-grid">
              <div>
                <label>Full Name</label>
                <p>{selectedUser.fullName || "N/A"}</p>
              </div>

              <div>
                <label>Father's Name</label>
                <p>{selectedUser.fatherName || "N/A"}</p>
              </div>

              <div>
                <label>Email</label>
                <p>{selectedUser.email || "N/A"}</p>
              </div>

              <div>
                <label>Mobile</label>
                <p>{selectedUser.mobile || "N/A"}</p>
              </div>

              <div>
                <label>Gender</label>
                <p>{selectedUser.gender || "N/A"}</p>
              </div>

              <div>
                <label>Date of Birth</label>
                <p>{selectedUser.dob || "N/A"}</p>
              </div>

              <div>
                <label>College</label>
                <p>{getValue(selectedUser.college)}</p>
              </div>

              <div>
                <label>Session</label>
                <p>{getValue(selectedUser.session)}</p>
              </div>

              <div>
                <label>Course</label>
                <p>{selectedUser.course || "N/A"}</p>
              </div>

              <div>
                <label>Enrollment Number</label>
                <p>{selectedUser.enrollement || "N/A"}</p>
              </div>

              <div>
                <label>Registration Date</label>
                <p>{formatDate(selectedUser.createdAt)}</p>
              </div>

              <div>
                <label>Account Status</label>
                <p>
                  <span
                    className={`um-status ${
                      selectedUser.status === "blocked"
                        ? "um-status-blocked"
                        : "um-status-active"
                    }`}
                  >
                    {selectedUser.status || "active"}
                  </span>
                </p>
              </div>
            </div>

            <div className="um-address">
              <label>Address</label>
              <p>{selectedUser.address || "N/A"}</p>
            </div>

            <div className="um-modal-actions">
              {selectedUser.status === "blocked" ? (
                <button
                  className="um-unblock-btn"
                  disabled={Boolean(updatingId)}
                  onClick={() => updateUserStatus(selectedUser, "active")}
                >
                  {updatingId === selectedUser._id
                    ? "Updating..."
                    : "Unblock User"}
                </button>
              ) : (
                <button
                  className="um-block-btn"
                  disabled={Boolean(updatingId)}
                  onClick={() => updateUserStatus(selectedUser, "blocked")}
                >
                  {updatingId === selectedUser._id
                    ? "Updating..."
                    : "Block User"}
                </button>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserManagement;
