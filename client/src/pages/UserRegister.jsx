import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "../pages/user/UserResiteration.css";
import image from "../assets/image.png";
import axios from "axios";
import API_URL from "../config/api";
import {
  FaUserGraduate,
  FaArrowRight,
  FaEye,
  FaEyeSlash,
} from "react-icons/fa";

const UserRegister = () => {
  const navigate = useNavigate();

  const [collegeList, setCollegeList] = useState([]);
  const [sessionList, setSessionList] = useState([]);

  const [showPassword, setShowPassword] = useState(false);
  const [step, setStep] = useState(1);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    fullName: "",
    fatherName: "",
    email: "",
    mobile: "",
    gender: "",
    dob: "",
    password: "",
    college: "",
    session: "",
    course: "",
    enrollement: "",
    address: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  // =========================
  // STEP 1 VALIDATION
  // =========================
  const validateStep1 = () => {
    if (!formData.fullName.trim()) {
      alert("Please enter your full name.");
      return false;
    }

    if (!formData.fatherName.trim()) {
      alert("Please enter your father name.");
      return false;
    }

    if (!formData.email.trim()) {
      alert("Please enter your email.");
      return false;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailRegex.test(formData.email.trim())) {
      alert("Please enter a valid email address.");
      return false;
    }

    if (!formData.mobile.trim()) {
      alert("Please enter your mobile number.");
      return false;
    }

    const mobileRegex = /^[6-9]\d{9}$/;

    if (!mobileRegex.test(formData.mobile.trim())) {
      alert("Please enter a valid 10 digit mobile number.");
      return false;
    }

    if (!formData.gender) {
      alert("Please select your gender.");
      return false;
    }

    if (!formData.dob) {
      alert("Please select your date of birth.");
      return false;
    }

    if (!formData.password) {
      alert("Please enter your password.");
      return false;
    }

    if (formData.password.length < 6) {
      alert("Password must be at least 6 characters.");
      return false;
    }

    return true;
  };

  // =========================
  // STEP 2 VALIDATION
  // =========================
  const validateStep2 = () => {
    if (!formData.college) {
      alert("Please select your college.");
      return false;
    }

    if (!formData.session) {
      alert("Please select your session.");
      return false;
    }

    if (!formData.course.trim()) {
      alert("Please enter your course.");
      return false;
    }

    if (!formData.enrollement.trim()) {
      alert("Please enter your enrollment number.");
      return false;
    }

    if (!formData.address.trim()) {
      alert("Please enter your address.");
      return false;
    }

    return true;
  };

  // =========================
  // NEXT STEP
  // =========================
  const nextStep = (e) => {
    e.preventDefault();

    if (step === 1) {
      const isValid = validateStep1();

      if (!isValid) {
        return;
      }
    }

    if (step === 2) {
      const isValid = validateStep2();

      if (!isValid) {
        return;
      }
    }

    if (step < 3) {
      setStep((prev) => prev + 1);
    }
  };

  // =========================
  // PREVIOUS STEP
  // =========================
  const prevStep = () => {
    if (step > 1) {
      setStep((prev) => prev - 1);
    }
  };

  // =========================
  // FETCH COLLEGES
  // =========================
  const fetchColleges = async () => {
    try {
      const res = await axios.get(
        	`${API_URL}/api/college/show`
      );

      setCollegeList(res.data.college || []);
    } catch (err) {
      console.log("College Fetch Error:", err);
      alert("Unable to load colleges.");
    }
  };

  // =========================
  // FETCH SESSIONS
  // =========================
  const fetchSessions = async () => {
    try {
      const res = await axios.get(
        `${API_URL}/api/session/show`
      );

      setSessionList(res.data.session || []);
    } catch (err) {
      console.log("Session Fetch Error:", err);
      alert("Unable to load sessions.");
    }
  };

  // =========================
  // PAGE LOAD
  // =========================
  useEffect(() => {
    fetchColleges();
    fetchSessions();
  }, []);

  // =========================
  // DEBUG
  // =========================
  useEffect(() => {
    console.log("College List:", collegeList);
    console.log("Session List:", sessionList);
  }, [collegeList, sessionList]);

  // =========================
  // REGISTER USER
  // =========================
  const registerUser = async () => {
    // Final validation
    if (!validateStep1()) {
      setStep(1);
      return;
    }

    if (!validateStep2()) {
      setStep(2);
      return;
    }

    if (loading) {
      return;
    }

    try {
      setLoading(true);

      console.log("Sending Data =>", formData);

      const res = await axios.post(
        `${API_URL}/api/user/register`,
        formData
      );

      console.log("Registration Response:", res.data);

      alert("Registration Successful");

      navigate("/user-login");
    } catch (err) {
      console.log("Registration Error:", err);

      if (err.response) {
        alert(
          err.response.data?.message ||
          "Registration Failed"
        );
      } else {
        alert("Server not responding. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="register-container">

      {/* ================= LEFT SECTION ================= */}

      <div className="left-section">

        <div className="left-content">

          <div className="icon-box">
            <FaUserGraduate />
          </div>

          <h1>Join the University Portal</h1>

          <p>
            Create your account to submit complaints,
            track them, and engage with the community.
          </p>

          <div className="steps">

            {/* STEP 1 */}

            <div className="step">

              <div
                className={`circle ${
                  step >= 1 ? "active" : ""
                }`}
              >
                {step > 1 ? "✔" : "1"}
              </div>

              <div className="text">
                <h3>Personal Details</h3>
                <span>
                  Name, email, password & contact
                </span>
              </div>

            </div>

            {/* STEP 2 */}

            <div className="step">

              <div
                className={`circle ${
                  step >= 2 ? "active" : ""
                }`}
              >
                {step > 2 ? "✔" : "2"}
              </div>

              <div className="text">
                <h3>Academic Details</h3>
                <span>
                  College, session, course & address
                </span>
              </div>

            </div>

            {/* STEP 3 */}

            <div className="step">

              <div
                className={`circle ${
                  step >= 3 ? "active" : ""
                }`}
              >
                3
              </div>

              <div className="text">
                <h3>Start Using GRS</h3>
                <span>
                  Submit & Track Complaints
                </span>
              </div>

            </div>

          </div>

        </div>

      </div>

      {/* ================= RIGHT SECTION ================= */}

      <div className="right-section">

        <div className="form-card">

          <img
            src={image}
            alt="logo"
            className="logo"
          />

          <h1>Create Account</h1>

          <p className="sub-title">
            Fill your personal information to get started.
          </p>

          {/* ================= PROGRESS ================= */}

          <div className="progress-wrapper">

            <div
              className={`progress-circle ${
                step >= 1 ? "active" : ""
              }`}
            >
              1
            </div>

            <div
              className={`progress-line ${
                step >= 2 ? "active" : ""
              }`}
            ></div>

            <div
              className={`progress-circle ${
                step >= 2 ? "active" : ""
              }`}
            >
              2
            </div>

          </div>

          <form onSubmit={nextStep}>

            {/* ================= STEP 1 ================= */}

            {step === 1 && (
              <>

                <div className="row">

                  <div className="input-box">

                    <label>Full Name *</label>

                    <input
                      type="text"
                      name="fullName"
                      placeholder="Your Full Name"
                      value={formData.fullName}
                      onChange={handleChange}
                    />

                  </div>

                  <div className="input-box">

                    <label>Father Name *</label>

                    <input
                      type="text"
                      name="fatherName"
                      placeholder="Father Name"
                      value={formData.fatherName}
                      onChange={handleChange}
                    />

                  </div>

                </div>

                <div className="row">

                  <div className="input-box">

                    <label>Email *</label>

                    <input
                      type="email"
                      name="email"
                      placeholder="Email"
                      value={formData.email}
                      onChange={handleChange}
                    />

                  </div>

                  <div className="input-box">

                    <label>Mobile *</label>

                    <input
                      type="tel"
                      name="mobile"
                      placeholder="10 Digit Mobile Number"
                      value={formData.mobile}
                      maxLength="10"
                      onChange={handleChange}
                    />

                  </div>

                </div>

                <div className="row">

                  <div className="input-box">

                    <label>Gender *</label>

                    <select
                      name="gender"
                      value={formData.gender}
                      onChange={handleChange}
                    >

                      <option value="">
                        Select
                      </option>

                      <option value="Male">
                        Male
                      </option>

                      <option value="Female">
                        Female
                      </option>

                      <option value="Other">
                        Other
                      </option>

                    </select>

                  </div>

                  <div className="input-box">

                    <label>Date Of Birth *</label>

                    <input
                      type="date"
                      name="dob"
                      value={formData.dob}
                      onChange={handleChange}
                    />

                  </div>

                </div>

                <div className="password-box">

                  <label>Password *</label>

                  <div className="password-input">

                    <input
                      type={
                        showPassword
                          ? "text"
                          : "password"
                      }
                      name="password"
                      placeholder="Create Strong Password"
                      value={formData.password}
                      onChange={handleChange}
                    />

                    <span
                      onClick={() =>
                        setShowPassword(
                          !showPassword
                        )
                      }
                    >
                      {showPassword ? (
                        <FaEyeSlash />
                      ) : (
                        <FaEye />
                      )}
                    </span>

                  </div>

                </div>

                <button
                  type="submit"
                  className="next-btn"
                >
                  Next Step
                  <FaArrowRight />
                </button>

              </>
            )}

            {/* ================= STEP 2 ================= */}

            {step === 2 && (
              <>

                <div className="row">

                  <div className="input-box">

                    <label>College *</label>

                    <select
                      name="college"
                      value={formData.college}
                      onChange={handleChange}
                    >

                      <option value="">
                        Select College
                      </option>

                      {collegeList.map((college) => (
                        <option
                          key={college._id}
                          value={college._id}
                        >
                          {college.name}
                        </option>
                      ))}

                    </select>

                  </div>

                  <div className="input-box">

                    <label>Session *</label>

                    <select
                      name="session"
                      value={formData.session}
                      onChange={handleChange}
                    >

                      <option value="">
                        Select Session
                      </option>

                      {sessionList.map((session) => (
                        <option
                          key={session._id}
                          value={session._id}
                        >
                          {session.name}
                        </option>
                      ))}

                    </select>

                  </div>

                </div>

                <div className="row">

                  <div className="input-box">

                    <label>Course *</label>

                    <input
                      type="text"
                      name="course"
                      placeholder="Enter Course"
                      value={formData.course}
                      onChange={handleChange}
                    />

                  </div>

                  <div className="input-box">

                    <label>Enrollment No *</label>

                    <input
                      type="text"
                      name="enrollement"
                      placeholder="Enrollment Number"
                      value={formData.enrollement}
                      onChange={handleChange}
                    />

                  </div>

                </div>

                <div className="input-box">

                  <label>Address *</label>

                  <textarea
                    rows="4"
                    name="address"
                    placeholder="Enter Address"
                    value={formData.address}
                    onChange={handleChange}
                  ></textarea>

                </div>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginTop: "20px",
                  }}
                >

                  <button
                    type="button"
                    className="next-btn"
                    onClick={prevStep}
                  >
                    Previous
                  </button>

                  <button
                    type="button"
                    className="next-btn"
                    onClick={nextStep}
                  >
                    Next Step
                    <FaArrowRight />
                  </button>

                </div>

              </>
            )}

            {/* ================= STEP 3 ================= */}

            {step === 3 && (
              <>

                <h3
                  style={{
                    marginBottom: "20px",
                    textAlign: "center",
                  }}
                >
                  Review Details
                </h3>

                <table className="table table-bordered">

                  <tbody>

                    <tr>
                      <th>Full Name</th>
                      <td>{formData.fullName}</td>
                    </tr>

                    <tr>
                      <th>Father Name</th>
                      <td>{formData.fatherName}</td>
                    </tr>

                    <tr>
                      <th>Email</th>
                      <td>{formData.email}</td>
                    </tr>

                    <tr>
                      <th>Mobile</th>
                      <td>{formData.mobile}</td>
                    </tr>

                    <tr>
                      <th>Gender</th>
                      <td>{formData.gender}</td>
                    </tr>

                    <tr>
                      <th>Date Of Birth</th>
                      <td>{formData.dob}</td>
                    </tr>

                    <tr>
                      <th>College</th>
                      <td>
                        {
                          collegeList.find(
                            (college) =>
                              college._id ===
                              formData.college
                          )?.name || formData.college
                        }
                      </td>
                    </tr>

                    <tr>
                      <th>Session</th>
                      <td>
                        {
                          sessionList.find(
                            (session) =>
                              session._id ===
                              formData.session
                          )?.name || formData.session
                        }
                      </td>
                    </tr>

                    <tr>
                      <th>Course</th>
                      <td>{formData.course}</td>
                    </tr>

                    <tr>
                      <th>Enrollment</th>
                      <td>{formData.enrollement}</td>
                    </tr>

                    <tr>
                      <th>Address</th>
                      <td>{formData.address}</td>
                    </tr>

                  </tbody>

                </table>

                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    marginTop: "20px",
                  }}
                >

                  <button
                    type="button"
                    className="next-btn"
                    onClick={prevStep}
                    disabled={loading}
                  >
                    Previous
                  </button>

                  <button
                    type="button"
                    className="next-btn"
                    onClick={registerUser}
                    disabled={loading}
                  >
                    {loading
                      ? "Registering..."
                      : "Register"}
                  </button>

                </div>

              </>
            )}

          </form>

          <p className="signin">

            Already have an account?

            <span
              onClick={() => navigate("/user-login")}
              style={{ cursor: "pointer" }}
            >
              {" "}Sign In
            </span>

          </p>

        </div>

      </div>

    </div>
  );
};

export default UserRegister;
