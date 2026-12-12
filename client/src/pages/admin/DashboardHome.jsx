import API_URL from "../../config/api";
import React, { useEffect, useState } from "react";
import axios from "axios";

import "./Dashboard.css";


function DashboardHome() {


  const [stats, setStats] = useState({

    totalUsers: 0,
    totalColleges: 0,
    notProcessedComplaints: 0,
    pendingComplaints: 0,
    closedComplaints: 0,
    blockedUsers: 0

  });



  const fetchStats = async () => {

    try {

      const res = await axios.get(
        API_URL + "/api/dashboard/stats"
      );


      setStats(res.data);


    } catch (error) {

      console.log("Dashboard Stats Error:", error);

    }

  };



  useEffect(() => {


    // first load
    fetchStats();


    // auto refresh every 3 seconds
    const interval = setInterval(() => {

      fetchStats();

    }, 3000);



    return () => clearInterval(interval);


  }, []);




  return (

    <div className="dashboard-home">


      <div className="dashboard-header">

        <h2>Dashboard Overview</h2>

        <p>Welcome back! Here's what's happening today.</p>

      </div>



      <div className="dashboard-cards">



        <div className="dashboard-card">

          <h1>{stats.totalUsers}</h1>

          <p>Total Users</p>

        </div>




        <div className="dashboard-card">

          <h1>{stats.totalColleges}</h1>

          <p>Total Colleges</p>

        </div>





        <div className="dashboard-card">

          <h1>{stats.notProcessedComplaints}</h1>

          <p>Not Processed</p>

        </div>





        <div className="dashboard-card">

          <h1>{stats.pendingComplaints}</h1>

          <p>Pending Complaints</p>

        </div>





        <div className="dashboard-card">

          <h1>{stats.closedComplaints}</h1>

          <p>Closed Complaints</p>

        </div>





        <div className="dashboard-card">

          <h1>{stats.blockedUsers}</h1>

          <p>Blocked Users</p>

        </div>



      </div>


    </div>

  );

}



export default DashboardHome;
