import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ComplainManagement.css";

function ComplainManagement() {
  const [showModal, setShowModal] = useState(false);
  const [complain, setComplain] = useState([]);
const [search, setSearch] = useState("");
  const [isEdit, setIsEdit] = useState(false);
  const [complainId, setComplainId] = useState("");

  const [data, setData] = useState({
    name: "",
    description: "",
  });

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const fetchComplain = async () => {
    try {
      const res = await axios.get(
        "http://localhost:5000/api/complain/show"
      );

      setComplain(res.data.complain);
    } catch (err) {
      console.log(err);
    }
  };

  useEffect(() => {
    fetchComplain();
  }, []);
  const editComplain = (item) => {

    setData({
      name: item.name,
      description: item.description,
    });

    setComplainId(item._id);

    setIsEdit(true);

    setShowModal(true);

  };
  const saveComplain = async () => {

    if (data.name === "" || data.description === "") {
      alert("Please Fill All Fields");
      return;
    }

    try {

      const res = await axios.post(
        "http://localhost:5000/api/complain/register",
        data
      );

      alert(res.data.msg);

      if (res.data.msg === "Complaint Registered Successfully") {

        setData({
          name: "",
          description: "",
        });

        setShowModal(false);

        fetchComplain();

      }

    } catch (err) {

      console.log(err);
      alert("Server Error");

    }

  };

  const deleteComplain = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this complaint?"
    );

    if (!confirmDelete) return;

    try {

      const res = await axios.delete(
        `http://localhost:5000/api/complain/${id}`
      );

      alert(res.data.msg);

      fetchComplain();

    } catch (err) {

      console.log(err);
      alert("Server Error");

    }

  };
  const changeStatus = async (id, status) => {

    try {

      const res = await axios.patch(
        `http://localhost:5000/api/complain/${id}`,
        {
          status:
            status === "active"
              ? "inactive"
              : "active",
        }
      );

      alert(res.data.msg);

      fetchComplain();

    } catch (err) {

      console.log(err);

      alert("Server Error");

    }

  };
  const updateComplain = async () => {

    if (data.name === "" || data.description === "") {
      alert("Please Fill All Fields");
      return;
    }

    try {

      const res = await axios.put(
        `http://localhost:5000/api/complain/${complainId}`,
        data
      );

      alert(res.data.msg);

      setData({
        name: "",
        description: "",
      });

      setComplainId("");
      setIsEdit(false);
      setShowModal(false);

      fetchComplain();

    } catch (err) {

      console.log(err);
      alert("Server Error");

    }

  };
  const filteredComplain = complain.filter((item) =>
  item.name.toLowerCase().includes(search.toLowerCase())
);
  return (
    <>
      <>
        {/* Header */}
        <div className="college-header">

          <div>
            <h2>Complaint Types</h2>
            <p>Manage Complaint Categories</p>
          </div>

          <button
            className="btn btn-primary"
            onClick={() => {
              setData({
                name: "",
                description: "",
              });

              setIsEdit(false);
              setComplainId("");
              setShowModal(true);
            }}
          >
            + Add Complaint
          </button>

        </div>

        {/* Search */}
        <div className="search-box mb-3">
          <input
  type="text"
  className="form-control"
  placeholder="Search Complaint..."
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
                <th>Complaint Name</th>
                <th>Description</th>
                <th>Status</th>
                <th width="180">Action</th>

              </tr>

            </thead>

            <tbody>

             {filteredComplain.length > 0 ? (

                filteredComplain.map((item, index) => (

                  <tr key={item._id}>

                    <td>{index + 1}</td>

                    <td>{item.name}</td>

                    <td>{item.description}</td>
                    <td>

                      <button
                        className={
                          item.status === "active"
                            ? "btn btn-success btn-sm"
                            : "btn btn-secondary btn-sm"
                        }
                        onClick={() =>
                          changeStatus(item._id, item.status)
                        }
                      >
                        {item.status}
                      </button>

                    </td>

                    <td>

                      <button
                        className="btn btn-warning btn-sm me-2"
                        onClick={() => editComplain(item)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteComplain(item._id)}
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))

              ) : (

                <tr>

                  <td colSpan="5" className="text-center">
                    No Complaint Found
                  </td>

                </tr>

              )}

            </tbody>

          </table>

        </div>
        {showModal && (

          <div className="modal-overlay">

            <div className="college-modal">

              <div className="modal-header">

                <h4>
                  {isEdit ? "Update Complaint" : "Add Complaint"}
                </h4>

                <button
                  className="btn-close"
                  onClick={() => setShowModal(false)}
                ></button>

              </div>

              <div className="modal-body">

                <div className="mb-3">

                  <label className="form-label">
                    Complaint Name
                  </label>

                  <input
                    type="text"
                    name="name"
                    className="form-control"
                    placeholder="Enter Complaint Name"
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
                  onClick={isEdit ? updateComplain : saveComplain}
                >
                  {isEdit ? "Update Complaint" : "Save Complaint"}
                </button>

              </div>

            </div>

          </div>

        )}
      </>
    </>
  );
}

export default ComplainManagement;