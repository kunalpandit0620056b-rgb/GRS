import React, { useEffect, useState } from "react";
import axios from "axios";
import "./SessionManagement.css";

function SessionManagement() {

  const [showModal, setShowModal] = useState(false);
  const [isEdit, setIsEdit] = useState(false);
  const [sessionId, setSessionId] = useState("");
  const [session, setSession] = useState([]);

  const [data, setData] = useState({
    name: "",
  });

  const handleChange = (e) => {
    setData({
      ...data,
      [e.target.name]: e.target.value,
    });
  };

  const fetchSession = async () => {

    try {

      const res = await axios.get(
        "http://localhost:5000/api/session/show"
      );

      setSession(res.data.session);

    } catch (err) {

      console.log(err);

    }

  };

  useEffect(() => {
    fetchSession();
  }, []);

  const saveSession = async () => {

    if (data.name === "") {

      alert("Please Enter Session");

      return;

    }


    try {

      const res = await axios.post(
        "http://localhost:5000/api/session/register",
        data
      );

      alert(res.data.msg);

      if (res.data.msg === "Session Registered Successfully") {

        setData({
          name: "",
        });

        setShowModal(false);

        fetchSession();

      }

    } catch (err) {

      console.log(err);

      alert("Server Error");

    }

  };
  const editSession = (item) => {

    setData({
      name: item.name,
    });

    setSessionId(item._id);

    setIsEdit(true);

    setShowModal(true);

  };

  const updateSession = async () => {

    if (data.name === "") {
      alert("Please Enter Session");
      return;
    }

    try {

      const res = await axios.put(
        `http://localhost:5000/api/session/${sessionId}`,
        data
      );

      alert(res.data.msg);

      setShowModal(false);

      setIsEdit(false);

      setSessionId("");

      setData({
        name: "",
      });

      fetchSession();

    } catch (err) {

      console.log(err);

      alert("Server Error");

    }

  };
  const deleteSession = async (id) => {

    const confirmDelete = window.confirm(
      "Are you sure you want to delete this session?"
    );

    if (!confirmDelete) return;

    try {

      const res = await axios.delete(
        `http://localhost:5000/api/session/${id}`
      );

      alert(res.data.msg);

      fetchSession();

    } catch (err) {

      console.log(err);

      alert("Server Error");

    }

  };
  const changeStatus = async (id, status) => {

    try {

      const res = await axios.patch(
        `http://localhost:5000/api/session/${id}`,
        {
          status:
            status === "active"
              ? "inactive"
              : "active",
        }
      );

      alert(res.data.msg);

      fetchSession();

    } catch (err) {

      console.log(err);

      alert("Server Error");

    }

  };
  return (
    <>

      {/* Header */}

      <div className="session-header">

        <div>

          <h2>Session Management</h2>

          <p>Manage University Sessions</p>

        </div>

        <button
          className="btn btn-primary"
          onClick={() => {

            setData({
              name: "",
            });

            setIsEdit(false);

            setSessionId("");

            setShowModal(true);

          }}
        >
          + Add Session
        </button>

      </div>

      {/* Search */}

      <div className="search-box mb-3">

        <input
          type="text"
          className="form-control"
          placeholder="Search Session..."
        />

      </div>

      {/* Table */}

      <div className="table-responsive">

        <table className="table table-bordered table-hover align-middle">

          <thead className="table-dark">

            <tr>

              <th>#</th>
              <th>Session</th>
              <th>Status</th>
              <th width="170">Action</th>

            </tr>

          </thead>

          <tbody>

            {

              session.length > 0 ?

                session.map((item, index) => (

                  <tr key={item._id}>

                    <td>{index + 1}</td>

                    <td>{item.name}</td>

                    <td>

                      <button
                        className={
                          item.status === "active"
                            ? "btn btn-success btn-sm"
                            : "btn btn-danger btn-sm"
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
                        onClick={() => editSession(item)}
                      >
                        Edit
                      </button>

                      <button
                        className="btn btn-danger btn-sm"
                        onClick={() => deleteSession(item._id)}
                      >
                        Delete
                      </button>

                    </td>

                  </tr>

                ))

                :

                <tr>

                  <td colSpan="4" className="text-center">

                    No Session Found

                  </td>

                </tr>

            }

          </tbody>

        </table>

      </div>
      {/* Modal */}

      {showModal && (

        <div className="modal-overlay">

          <div className="college-modal">

            <div className="modal-header">

              <h4>
                {isEdit ? "Update Session" : "Add Session"}
              </h4>

              <button
                className="btn-close"
                onClick={() => setShowModal(false)}
              ></button>

            </div>

            <div className="modal-body">

              <div className="mb-3">

                <label className="form-label">
                  Session Name
                </label>

                <input
                  type="text"
                  name="name"
                  className="form-control"
                  placeholder="Example : 2025-26"
                  value={data.name}
                  onChange={handleChange}
                />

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
                onClick={isEdit ? updateSession : saveSession}
              >
                {isEdit ? "Update Session" : "Save Session"}
              </button>

            </div>

          </div>

        </div>

      )}
    </>
  );

}

export default SessionManagement;