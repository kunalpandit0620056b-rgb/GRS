import React, { useEffect, useState } from "react";
import axios from "axios";
import "./CollegeManagement.css";

function CollegeManagement() {

  const [showModal, setShowModal] = useState(false);
  const [college, setCollege] = useState([]);
  const [isEdit, setIsEdit] = useState(false);
  const [collegeId, setCollegeId] = useState("");
const [search, setSearch] = useState("");
  const [data, setData] = useState({
    name: "",
    description: "",
  });

  // ==========================
  // Handle Input Change
  // ==========================
  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  // ==========================
  // Fetch College
  // ==========================
  const fetchCollege = async () => {
    try {

      const res = await axios.get(
        "http://localhost:5000/api/college/show"
      );

      setCollege(res.data.college);

    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchCollege();
  }, []);

  // ==========================
  // Save College
  // ==========================
  const saveCollege = async () => {

    if (data.name === "" || data.description === "") {
      alert("Please Fill All Fields");
      return;
    }

    try {

      const res = await axios.post(
        "http://localhost:5000/api/college/register",
        data
      );

      alert(res.data.msg);

      if (res.data.msg === "College Registered Successfully") {

        setData({
          name: "",
          description: "",
        });

        setShowModal(false);

        fetchCollege();

      }

    } catch (err) {

      console.log(err);

      alert("Server Error");

    }

  };

  // ==========================
  // Edit College
  // ==========================
  const editCollege = (item) => {

    setData({
      name: item.name,
      description: item.description,
    });

    setCollegeId(item._id);

    setIsEdit(true);

    setShowModal(true);

  };

  // ==========================
  // Update College
  // ==========================
  const updateCollege = async () => {

    if (data.name === "" || data.description === "") {
      alert("Please Fill All Fields");
      return;
    }

    try {

      const res = await axios.put(
        `http://localhost:5000/api/college/${collegeId}`,
        data
      );

      alert(res.data.msg);

      setShowModal(false);

      setIsEdit(false);

      setCollegeId("");

      setData({
        name: "",
        description: "",
      });

      fetchCollege();

    } catch (err) {

      console.log(err);

      alert("Server Error");

    }

  };

  // ==========================
  // Delete College
  // ==========================
  const deleteCollege = async (id) => {

    if (!window.confirm("Are you sure you want to delete this college?")) {
      return;
    }

    try {

      const res = await axios.delete(
        `http://localhost:5000/api/college/${id}`
      );

      alert(res.data.msg);

      fetchCollege();

    } catch (err) {

      console.log(err);

      alert("Server Error");

    }

  };
const filteredCollege = college.filter((item) =>
  item.name.toLowerCase().includes(search.toLowerCase())
);
  return (<>
  {/* Header */}
  <div className="college-header">

    <div>
      <h2>College Management</h2>
      <p>Manage all colleges of the university</p>
    </div>

    <button
      className="btn btn-primary"
      onClick={() => {

        setData({
          name: "",
          description: "",
        });

        setCollegeId("");
        setIsEdit(false);

        setShowModal(true);

      }}
    >
      + Add College
    </button>

  </div>

  {/* Search */}
  <div className="search-box mb-3">
   <input
  type="text"
  className="form-control"
  placeholder="Search College..."
  value={search}
  onChange={(e) => setSearch(e.target.value)}
/>
  </div>

  {/* Table */}
  <div className="table-responsive">

    <table className="table table-bordered table-hover align-middle">

      <thead className="table-dark">

        <tr>

          <th>#</th>
          <th>College Name</th>
          <th>Description</th>
          <th>Status</th>
          <th width="200">Action</th>

        </tr>

      </thead>

      <tbody>

        {filteredCollege.length > 0 ? (

          filteredCollege.map((item, index) => (

            <tr key={item._id}>

              <td>{index + 1}</td>

              <td>{item.name}</td>

              <td>{item.description}</td>

              <td>

                <span
                  className={
                    item.status === "active"
                      ? "badge bg-success"
                      : "badge bg-danger"
                  }
                >
                  {item.status}
                </span>

              </td>

              <td>

                <button
                  className="btn btn-warning btn-sm me-2"
                  onClick={() => editCollege(item)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => deleteCollege(item._id)}
                >
                  Delete
                </button>

              </td>

            </tr>

          ))

        ) : (

          <tr>

            <td colSpan="5" className="text-center">
              No College Found
            </td>

          </tr>

        )}

      </tbody>

    </table>

  </div>

  {/* Modal */}

  {showModal && (

    <div className="modal-overlay">

      <div className="college-modal">

        <div className="modal-header">

          <h4>
            {isEdit ? "Update College" : "Add College"}
          </h4>

          <button
            className="btn-close"
            onClick={() => setShowModal(false)}
          ></button>

        </div>

        <div className="modal-body">

          <div className="mb-3">

            <label className="form-label">
              College Name
            </label>

            <input
              type="text"
              name="name"
              className="form-control"
              placeholder="Enter College Name"
              value={data.name}
              onChange={handleChange}
            />

          </div>

          <div className="mb-3">

            <label className="form-label">
              Description
            </label>

            <textarea
              name="description"
              className="form-control"
              rows="4"
              placeholder="Enter Description"
              value={data.description}
              onChange={handleChange}
            ></textarea>

          </div>

        </div>

        <div className="modal-footer">

          <button
            className="btn btn-secondary"
            onClick={() => setShowModal(false)}
          >
            Cancel
          </button>

          <button
            className="btn btn-primary"
            onClick={isEdit ? updateCollege : saveCollege}
          >
            {isEdit ? "Update College" : "Save College"}
          </button>

        </div>

      </div>

    </div>

  )}

</>
  );
}

export default CollegeManagement;