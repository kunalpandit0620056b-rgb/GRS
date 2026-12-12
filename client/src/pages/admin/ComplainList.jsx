import API_URL from "../../config/api";
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./ComplainList.css";

function ComplainList() {

  const [complaints, setComplaints] = useState([]);

  const fetchComplaints = async () => {

    try {

      const res = await axios.get(
        API_URL + "/api/complaint/show"
      );

      setComplaints(res.data.complaint);

    } catch (err) {

      console.log(err);

    }

  };

  useEffect(() => {

    fetchComplaints();

  }, []);

const updateStatus = async (id, status) => {

  try {

    const res = await axios.patch(
      `${API_URL}/api/complaint/${id}`,
      {
        status,
      }
    );

    alert(res.data.msg);

    fetchComplaints();

  } catch (err) {

    console.log(err);

    alert("Server Error");

  }

};

  return (

    <>

      <div className="college-header">

        <div>

          <h2>All Complaints</h2>

          <p>
            Manage Student Complaints
          </p>

        </div>

      </div>

      <div className="search-box mb-3">

        <input
          className="form-control"
          placeholder="Search Complaint..."
        />

      </div>

      <div className="table-responsive">

        <table className="table table-bordered table-hover">

          <thead className="table-dark">

            <tr>

              <th>#</th>

              <th>Student</th>

              <th>College</th>

              <th>Session</th>

              <th>Complaint Type</th>

              <th>Description</th>

              <th>Status</th>
              <th>Action</th>

            </tr>

          </thead>

          <tbody>

            {
              complaints.length > 0 ?

                complaints.map((item, index) => (

                  <tr key={item._id}>

                    <td>{index + 1}</td>

                    <td>{item.studentName}</td>

                    <td>{item.college?.name}</td>

                    <td>{item.session?.name}</td>

                    <td>{item.complaintType?.name}</td>

                    <td>{item.description}</td>

                    <td>

                      <span className="badge bg-warning text-dark">

                        {item.status}

                      </span>

                    </td>
                    <td>

                      {
                        item.status === "Pending" && (

                          <button
                            className="btn btn-primary btn-sm"
                            onClick={() => updateStatus(item._id, "Not Processed")}
                          >
                            Process
                          </button>

                        )
                      }

                      {
                        item.status === "Not Processed" && (

                          <button
                            className="btn btn-success btn-sm"
                            onClick={() => updateStatus(item._id, "Closed")}
                          >
                            Close
                          </button>

                        )
                      }

                      {
                        item.status === "Closed" && (

                          <button
                            className="btn btn-secondary btn-sm"
                            disabled
                          >
                            Closed
                          </button>

                        )
                      }

                    </td>
                  </tr>

                ))

                :

                <tr>

                  <td
                    colSpan="7"
                    className="text-center"
                  >

                    No Complaint Found

                  </td>

                </tr>

            }

          </tbody>

        </table>

      </div>

    </>

  );

}

export default ComplainList;
