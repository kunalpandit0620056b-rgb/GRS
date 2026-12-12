import API_URL from "../../config/api";
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./MyComplaints.css";

const MyComplaints = () => {

  const [complaints, setComplaints] = useState([]);

  const [studentName, setStudentName] = useState("");

  // ==========================
  // Load Logged In User
  // ==========================

  useEffect(() => {

    const token = localStorage.getItem("token");

    if (token) {

      axios.get(
        API_URL + "/api/user/profile",
        {
          headers: {
            Authorization: token,
          },
        }
      )

      .then((res) => {

        if (res.data.success) {

          setStudentName(res.data.user.fullName);

          fetchComplaints(res.data.user.fullName);

        }

      })

      .catch((err) => {

        console.log(err);

      });

    }

  }, []);

  // ==========================
  // Fetch My Complaints
  // ==========================

  const fetchComplaints = async (name) => {

    try {

      const res = await axios.get(
        `${API_URL}/api/complaint/my/${name}`
      );

      if (res.data.success) {

        setComplaints(res.data.complaint);

      }

    }

    catch (err) {

      console.log(err);

    }

  };
    // ==========================
  // UI
  // ==========================

  return (

    <div className="my-complaints-page">

      <div className="my-complaints-card">

        <h2>My Complaints</h2>

        <p>
          Here you can view all your submitted complaints.
        </p>

        {

          complaints.length === 0 ?

          (

            <div className="no-data">

              No Complaint Found

            </div>

          )

          :

          (

            <table className="complaint-table">

              <thead>

                <tr>

                  <th>S.No</th>

                  <th>Complaint Type</th>

                  <th>College</th>

                  <th>Session</th>

                  <th>Description</th>

                  <th>Status</th>

                  <th>Date</th>

                  <th>Document</th>

                </tr>

              </thead>

              <tbody>

                {

                  complaints.map((item, index) => (

                    <tr key={item._id}>

                      <td>{index + 1}</td>

                      <td>{item.complaintType?.name}</td>

                      <td>{item.college?.name}</td>

                      <td>{item.session?.name}</td>

                      <td>{item.description}</td>

                      <td>

                        <span
                          className={`status ${item.status
                            .replace(/\s/g, "")
                            .toLowerCase()}`}
                        >

                          {item.status}

                        </span>

                      </td>

                      <td>

                        {

                          new Date(item.createdAt)

                          .toLocaleDateString()

                        }

                      </td>

                      <td>

                        {

                          item.document ?

                          (

                            <a

                              href={item.document}

                              target="_blank"

                              rel="noreferrer"

                            >

                              View

                            </a>

                          )

                          :

                          (

                            "N/A"

                          )

                        }

                      </td>

                    </tr>

                  ))

                }

              </tbody>

            </table>

          )

        }

      </div>

    </div>

  );

};

export default MyComplaints;
