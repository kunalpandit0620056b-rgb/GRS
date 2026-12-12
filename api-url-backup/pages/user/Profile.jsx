import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Profile.css";

const Profile = () => {

  const [collegeList, setCollegeList] = useState([]);
  const [sessionList, setSessionList] = useState([]);

  const [formData, setFormData] = useState({

    fullName: "",
    fatherName: "",
    email: "",
    mobile: "",
    gender: "",
    dob: "",
    college: "",
    session: "",
    course: "",
    enrollement: "",
    address: "",

  });

  useEffect(() => {

    loadProfile();

    fetchCollege();

    fetchSession();

  }, []);

  // ==========================
  // Load Profile
  // ==========================

  const loadProfile = async () => {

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

      if (res.data.success) {

        const user = res.data.user;

        setFormData({

          fullName: user.fullName,
          fatherName: user.fatherName,
          email: user.email,
          mobile: user.mobile,
          gender: user.gender,
          dob: user.dob,
          college: user.college?._id,
          session: user.session?._id,
          course: user.course,
          enrollement: user.enrollement,
          address: user.address,

        });

      }

    }

    catch (err) {

      console.log(err);

    }

  };

  // ==========================
  // College
  // ==========================

  const fetchCollege = async () => {

    const res = await axios.get(

      "http://localhost:5000/api/college/active"

    );

    setCollegeList(res.data.college);

  };

  // ==========================
  // Session
  // ==========================

  const fetchSession = async () => {

    const res = await axios.get(

      "http://localhost:5000/api/session/active"

    );

    setSessionList(res.data.session);

  };
    // ==========================
  // Handle Change
  // ==========================

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]: e.target.value,

    });

  };

  // ==========================
  // Update Profile
  // ==========================

  const handleSubmit = async (e) => {

    e.preventDefault();

    try {

      const token = localStorage.getItem("token");

      const res = await axios.put(

        "http://localhost:5000/api/user/update-profile",

        formData,

        {

          headers: {

            Authorization: token,

          },

        }

      );

      alert(res.data.msg);

    }

    catch (err) {

      console.log(err);

      alert("Server Error");

    }

  };

  return (

    <div className="profile-page">

      <div className="profile-card">

        <h2>Update Profile</h2>

        <form onSubmit={handleSubmit}>

          <input
            type="text"
            name="fullName"
            placeholder="Full Name"
            value={formData.fullName}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="fatherName"
            placeholder="Father Name"
            value={formData.fatherName}
            onChange={handleChange}
            required
          />

          <input
            type="email"
            value={formData.email}
            readOnly
          />

          <input
            type="text"
            name="mobile"
            placeholder="Mobile"
            value={formData.mobile}
            onChange={handleChange}
            required
          />

          <select
            name="gender"
            value={formData.gender}
            onChange={handleChange}
          >

            <option value="">Select Gender</option>

            <option value="Male">Male</option>

            <option value="Female">Female</option>

            <option value="Other">Other</option>

          </select>

          <input
            type="date"
            name="dob"
            value={formData.dob}
            onChange={handleChange}
          />

          <select
            name="college"
            value={formData.college}
            onChange={handleChange}
          >

            {

              collegeList.map((item) => (

                <option
                  key={item._id}
                  value={item._id}
                >

                  {item.name}

                </option>

              ))

            }

          </select>

          <select
            name="session"
            value={formData.session}
            onChange={handleChange}
          >

            {

              sessionList.map((item) => (

                <option
                  key={item._id}
                  value={item._id}
                >

                  {item.name}

                </option>

              ))

            }

          </select>

          <input
            type="text"
            name="course"
            placeholder="Course"
            value={formData.course}
            onChange={handleChange}
          />

          <input
            type="text"
            name="enrollement"
            placeholder="Enrollment"
            value={formData.enrollement}
            onChange={handleChange}
          />

          <textarea
            rows="4"
            name="address"
            placeholder="Address"
            value={formData.address}
            onChange={handleChange}
          />

          <button
            type="submit"
            className="submit-btn"
          >

            Update Profile

          </button>

        </form>

      </div>

    </div>

  );

};

export default Profile;