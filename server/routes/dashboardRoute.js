const express = require("express");
const router = express.Router();

const User = require("../models/User");
const College = require("../models/College");
const Complaint = require("../models/Complaint");


// GET Dashboard Stats
router.get("/stats", async (req, res) => {

    try {

        const totalUsers = await User.countDocuments();

        const blockedUsers = await User.countDocuments({
            status: "blocked"
        });


        const totalColleges = await College.countDocuments({
            status: { $ne: "delete" }
        });


        const pendingComplaints = await Complaint.countDocuments({
            status: "Pending"
        });


        const notProcessedComplaints = await Complaint.countDocuments({
            status: "Not Processed"
        });


        const closedComplaints = await Complaint.countDocuments({
            status: "Closed"
        });



        res.status(200).json({

            totalUsers,
            totalColleges,
            pendingComplaints,
            notProcessedComplaints,
            closedComplaints,
            blockedUsers

        });


    } catch(error){

        console.log(error);

        res.status(500).json({
            message:"Dashboard stats error",
            error:error.message
        });

    }

});


module.exports = router;