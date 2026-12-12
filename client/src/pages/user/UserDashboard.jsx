import API_URL from "../../config/api";
import React, { useCallback, useEffect, useState } from "react";
import axios from "axios";
import "./UserDashboard.css";
import { useNavigate } from "react-router-dom";
import {
  FaArrowRight,
  FaCalendarAlt,
  FaCheckCircle,
  FaClock,
  FaComments,
  FaEnvelope,
  FaFileAlt,
  FaGraduationCap,
  FaPlus,
  FaSyncAlt,
  FaUniversity,
  FaUserCircle,
  FaUsers,
} from "react-icons/fa";

const API_BASE = API_URL + "/api";

const UserDashboard = () => {
  const navigate = useNavigate();

  const [user, setUser] = useState({});
  const [stats, setStats] = useState({
    totalComplaints: 0,
    pendingComplaints: 0,
    closedComplaints: 0,
  });

  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);
  const [error, setError] = useState("");

  const fetchDashboardStats = useCallback(async (studentName) => {
    if (!studentName) return;

    try {
      const res = await axios.get(
        `${API_BASE}/complaint/user-dashboard/${encodeURIComponent(studentName)}`
      );

      if (res.data.success) {
        setStats({
          totalComplaints: res.data.totalComplaints ?? 0,
          pendingComplaints: res.data.pendingComplaints ?? 0,
          closedComplaints: res.data.closedComplaints ?? 0,
        });
      }
    } catch (err) {
      console.error("Dashboard stats error:", err);
      setError("Complaint statistics load nahi ho paaye.");
    }
  }, []);

  const fetchProfile = useCallback(async () => {
    try {
      setError("");

      const token = localStorage.getItem("token");

      if (!token) {
        setError("Login session nahi mila. Dobara login karo.");
        return;
      }

      const res = await axios.get(`${API_BASE}/user/profile`, {
        headers: {
          authorization: token,
        },
      });

      if (res.data.success) {
        const profile = res.data.user || {};
        setUser(profile);

        if (profile.fullName) {
          await fetchDashboardStats(profile.fullName);
        }
      } else {
        setError("Profile information load nahi ho paayi.");
      }
    } catch (err) {
      console.error("Profile error:", err);
      setError(
        err.response?.data?.msg || "Server se connection nahi ho paaya."
      );
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
  }, [fetchDashboardStats]);

  useEffect(() => {
    fetchProfile();
  }, [fetchProfile]);

  const handleRefresh = () => {
    setRefreshing(true);
    fetchProfile();
  };

  const complaintCards = [
    {
      title: "Total Complaints",
      value: stats.totalComplaints,
      description: "All complaints submitted by you",
      icon: <FaUsers />,
      className: "total",
      path: "/user/my-complaints",
    },
    {
      title: "Pending Complaints",
      value: stats.pendingComplaints,
      description: "Complaints awaiting action",
      icon: <FaClock />,
      className: "pending",
      path: "/user/pending",
    },
    {
      title: "Closed Complaints",
      value: stats.closedComplaints,
      description: "Complaints marked as closed",
      icon: <FaCheckCircle />,
      className: "closed",
      path: "/user/closed",
    },
  ];

  const quickActions = [
    {
      title: "Submit a Complaint",
      description: "Register a new grievance",
      icon: <FaPlus />,
      path: "/user/add-complaint",
      className: "action-primary",
    },
    {
      title: "My Complaints",
      description: "View all your complaints",
      icon: <FaFileAlt />,
      path: "/user/my-complaints",
      className: "action-blue",
    },
    {
      title: "Discussion Forum",
      description: "Visit the student discussion area",
      icon: <FaComments />,
      path: "/user/discussion",
      className: "action-gold",
    },
    {
      title: "My Profile",
      description: "View and manage your profile",
      icon: <FaUserCircle />,
      path: "/user/profile",
      className: "action-purple",
    },
  ];

  if (loading) {
    return (
      <div className="user-dashboard-loading">
        <div className="dashboard-loader"></div>
        <p>Preparing your student dashboard...</p>
      </div>
    );
  }

  return (
    <div className="user-dashboard">
      <div className="student-dashboard-pattern"></div>

      {/* Dashboard Heading */}
      <div className="student-dashboard-heading">
        <div>
          <span className="student-eyebrow">
            <FaUniversity /> MITHILA STUDENT CONNECT
          </span>
          <h1>Student Dashboard</h1>
          <p>Welcome to your university grievance portal.</p>
        </div>

        <button
          className="dashboard-refresh-btn"
          onClick={handleRefresh}
          disabled={refreshing}
        >
          <FaSyncAlt className={refreshing ? "refresh-spinning" : ""} />
          {refreshing ? "Refreshing..." : "Refresh"}
        </button>
      </div>

      {/* Welcome Banner */}
      <section className="student-welcome-banner">
        <div className="welcome-banner-content">
          <span className="welcome-label">STUDENT PORTAL</span>

          <h2>
            Your Voice Matters.
            <br />
            <span>Your University Cares.</span>
          </h2>

          <p>
            Welcome back, {user.fullName || "Student"}! You can submit
            grievances, follow their progress and stay connected with your
            university from one place.
          </p>

          <button
            className="welcome-submit-btn"
            onClick={() => navigate("/user/add-complaint")}
          >
            <FaPlus /> Submit a Complaint <FaArrowRight />
          </button>
        </div>

        <div className="welcome-banner-art">
          <div className="art-circle art-circle-one"></div>
          <div className="art-circle art-circle-two"></div>
          <div className="art-emblem">
            <FaUniversity />
          </div>
          <span className="art-caption">MITHILA</span>
          <span className="art-caption-small">STUDENT CONNECT</span>
        </div>
      </section>

      {error && (
        <div className="dashboard-error">
          <span>{error}</span>
          <button onClick={handleRefresh}>Try Again</button>
        </div>
      )}

      {/* Complaint Overview */}
      <section className="dashboard-section">
        <div className="section-heading">
          <div>
            <span className="section-kicker">YOUR ACTIVITY</span>
            <h2>Complaint Overview</h2>
            <p>Track the status of your submitted grievances.</p>
          </div>

          <button
            className="section-link"
            onClick={() => navigate("/user/my-complaints")}
          >
            View All <FaArrowRight />
          </button>
        </div>

        <div className="student-stat-grid">
          {complaintCards.map((card) => (
            <button
              type="button"
              className={`student-stat-card ${card.className}`}
              key={card.title}
              onClick={() => navigate(card.path)}
            >
              <div className="stat-card-top">
                <div className="stat-icon">{card.icon}</div>
                <span className="stat-arrow">
                  <FaArrowRight />
                </span>
              </div>

              <div className="stat-number">{card.value}</div>
              <h3>{card.title}</h3>
              <p>{card.description}</p>
            </button>
          ))}
        </div>
      </section>

      {/* Quick Actions and Profile */}
      <div className="student-dashboard-bottom">
        <section className="dashboard-section quick-actions-section">
          <div className="section-heading">
            <div>
              <span className="section-kicker">QUICK ACCESS</span>
              <h2>What would you like to do?</h2>
              <p>Access your important student services.</p>
            </div>
          </div>

          <div className="student-quick-actions">
            {quickActions.map((action) => (
              <button
                type="button"
                key={action.title}
                className={`student-action-card ${action.className}`}
                onClick={() => navigate(action.path)}
              >
                <span className="action-icon">{action.icon}</span>

                <span className="action-text">
                  <strong>{action.title}</strong>
                  <small>{action.description}</small>
                </span>

                <FaArrowRight className="action-arrow" />
              </button>
            ))}
          </div>
        </section>

        {/* Student Profile */}
        <section className="student-profile-card">
          <div className="profile-card-heading">
            <span className="section-kicker">YOUR INFORMATION</span>
            <button
              onClick={() => navigate("/user/profile")}
              aria-label="Open profile"
            >
              <FaArrowRight />
            </button>
          </div>

          <div className="profile-user">
            <div className="profile-avatar">
              <FaUserCircle />
            </div>
            <div>
              <h3>{user.fullName || "Student"}</h3>
              <span>Registered Student</span>
            </div>
          </div>

          <div className="profile-detail-list">
            <div className="profile-detail">
              <FaEnvelope />
              <div>
                <small>Email Address</small>
                <strong>{user.email || "Not available"}</strong>
              </div>
            </div>

            <div className="profile-detail">
              <FaUniversity />
              <div>
                <small>College</small>
                <strong>{user.college?.name || "Not available"}</strong>
              </div>
            </div>

            <div className="profile-detail">
              <FaCalendarAlt />
              <div>
                <small>Academic Session</small>
                <strong>{user.session?.name || "Not available"}</strong>
              </div>
            </div>

            <div className="profile-detail">
              <FaGraduationCap />
              <div>
                <small>Course</small>
                <strong>{user.course || "Not available"}</strong>
              </div>
            </div>
          </div>

          <button
            className="profile-view-btn"
            onClick={() => navigate("/user/profile")}
          >
            View Full Profile <FaArrowRight />
          </button>
        </section>
      </div>

      <footer className="student-dashboard-footer">
        <span>Mithila Student Connect</span>
        <span>Your Voice Matters. Your University Cares.</span>
      </footer>
    </div>
  );
};

export default UserDashboard;
