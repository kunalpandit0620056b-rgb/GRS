import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ComplaintRegistration.css";

const ComplaintRegistration = () => {

  const [collegeList, setCollegeList] = useState([]);
  const [sessionList, setSessionList] = useState([]);
  const [complaintTypeList, setComplaintTypeList] = useState([]);

  const [user, setUser] = useState(null);

  const [formData, setFormData] = useState({
    studentName: "",
    college: "",
    session: "",
    complaintType: "",
    description: "",
    document: "",
  });

  useEffect(() => {
    fetchCollege();
    fetchSession();
    fetchComplaintType();
    fetchProfile();
  }, []);

  // ===============================
  // Logged In User Profile
  // ===============================

  const fetchProfile = async () => {

    try {

      const token = localStorage.getItem("token");

      const res = await axios.get(
        "http://localhost:5000/api/user/profile",
        {
          headers: {
            Authorization: token,
          },
        }
      );

      setUser(res.data.user);

      setFormData((prev) => ({
        ...prev,
        studentName: res.data.user.fullName,
      }));

    } catch (err) {

      console.log(err);

    }

  };

  // ===============================
  // Fetch Colleges
  // ===============================

  const fetchCollege = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/college/active"
      );

      setCollegeList(res.data.college);

    } catch (err) {

      console.log(err);

    }

  };

  // ===============================
  // Fetch Sessions
  // ===============================

  const fetchSession = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/session/active"
      );

      setSessionList(res.data.session);

    } catch (err) {

      console.log(err);

    }

  };

  // ===============================
  // Fetch Complaint Types
  // ===============================

  const fetchComplaintType = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/complain/show"
      );

      setComplaintTypeList(res.data.complain);

    } catch (err) {

      console.log(err);

    }

  };

  // ===============================
  // Handle Change
  // ===============================

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });

  };

  // ===============================
  // Submit Complaint
  // ===============================

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const res = await axios.post(
        "http://localhost:5000/api/complaint/register",
        formData
      );

      alert(res.data.msg);

      if (res.data.msg === "Complaint Submitted Successfully") {

        setFormData({
          studentName: user.fullName,
          college: "",
          session: "",
          complaintType: "",
          description: "",
          document: "",
        });

      }

    } catch (err) {

      console.log(err);

      alert("Server Error");

    }

  };

  return (

    <div className="complaint-page">

      <div className="complaint-card">

        <h2>Complaint Registration</h2>

        <p>
          Fill all required information carefully before submitting.
        </p>

        <form onSubmit={handleSubmit}>

          <div className="form-group">

            <label>Student Name</label>

            <input
              type="text"
              name="studentName"
              value={formData.studentName}
              readOnly
            />

          </div>

          <div className="form-group">

            <label>College</label>

            <select
              name="college"
              value={formData.college}
              onChange={handleChange}
              required
            >

              <option value="">Select College</option>

              {collegeList.map((item) => (

                <option
                  key={item._id}
                  value={item._id}
                >
                  {item.name}
                </option>

              ))}

            </select>

          </div>

          <div className="form-group">

            <label>Session</label>

            <select
              name="session"
              value={formData.session}
              onChange={handleChange}
              required
            >

              <option value="">Select Session</option>

              {sessionList.map((item) => (

                <option
                  key={item._id}
                  value={item._id}
                >
                  {item.name}
                </option>

              ))}

            </select>

          </div>
                    {/* Complaint Type */}

          <div className="form-group">

            <label>Complaint Type</label>

            <select
              name="complaintType"
              value={formData.complaintType}
              onChange={handleChange}
              required
            >

              <option value="">
                Select Complaint Type
              </option>

              {complaintTypeList.map((item) => (

                <option
                  key={item._id}
                  value={item._id}
                >
                  {item.name}
                </option>

              ))}

            </select>

          </div>

          {/* Description */}

          <div className="form-group">

            <label>Description</label>

            <textarea
              rows="5"
              name="description"
              placeholder="Write your complaint..."
              value={formData.description}
              onChange={handleChange}
              required
            />

          </div>

          {/* Supporting Document */}

          <div className="form-group">

            <label>Supporting Document (Optional)</label>

            <input
              type="text"
              name="document"
              placeholder="Document Link / File Name"
              value={formData.document}
              onChange={handleChange}
            />

          </div>

          <button
            type="submit"
            className="submit-btn"
          >

            Submit Complaint

          </button>

        </form>

      </div>

    </div>

  );

};

export default ComplaintRegistration;