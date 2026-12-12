import API_URL from "../../config/api";
import React, { useEffect, useState } from "react";
import axios from "axios";
import "./Closed.css";

const Closed = () => {

  const [complaints, setComplaints] = useState([]);

  useEffect(() => {

    loadClosed();

  }, []);

  const loadClosed = async () => {

    try {

      const token = localStorage.getItem("token");

      const profile = await axios.get(

        API_URL + "/api/user/profile",

        {

          headers: {

            Authorization: token,

          },

        }

      );

      const studentName = profile.data.user.fullName;

      const res = await axios.get(

        `${API_URL}/api/complaint/my/closed/${studentName}`

      );

      if (res.data.success) {

        setComplaints(res.data.complaint);

      }

    }

    catch (err) {

      console.log(err);

    }

  };
    return (

    <div className="my-complaints-page">

      <div className="my-complaints-card">

        <h2>Closed Complaints</h2>

        {

          complaints.length === 0 ?

          (

            <div className="no-data">

              No Closed Complaint Found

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

                        <span className="status closed">

                          {item.status}

                        </span>

                      </td>

                      <td>

                        {

                          new Date(item.createdAt)

                          .toLocaleDateString()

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

export default Closed;
