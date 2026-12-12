const express = require("express");
const routes = express.Router();

const Complaint = require("../models/Complaint");

// ==========================
// Register Complaint
// ==========================
routes.post("/register", async (req, res) => {
  try {
    const {
      studentName,
      college,
      session,
      complaintType,
      description,
      document,
    } = req.body;

    if (
      !studentName ||
      !college ||
      !session ||
      !complaintType ||
      !description
    ) {
      return res.json({
        msg: "Please Enter All Fields",
      });
    }

    const complaint = new Complaint({
       
      studentName,
      college,
      session,
      complaintType,
      description,
      document,
      status: "Pending",
    });

    await complaint.save();

    return res.json({
  success: true,
  msg: "Complaint Submitted Successfully",
});
  } catch (err) {

    console.log(err);

   return res.json({
  success: false,
  msg: "Server Error",
});

  }
});

// ==========================
// Show All Complaints
// ==========================
routes.get("/show", async (req, res) => {
  try {

    const data = await Complaint.find()

      .populate("college", "name")
      .populate("session", "name")
      .populate("complaintType", "name")

      .sort({ createdAt: -1 });

    return res.json({
      msg: "Complaint Fetched Successfully",
      complaint: data,
    });

  } catch (err) {

    console.log(err);

    return res.json({
      msg: "Server Error",
    });

  }
});
// ==========================
// My Complaints
// ==========================

routes.get("/my/:studentName", async (req, res) => {

  try {

    const { studentName } = req.params;

    const data = await Complaint.find({

      studentName: studentName

    })

      .populate("college", "name")
      .populate("session", "name")
      .populate("complaintType", "name")

      .sort({ createdAt: -1 });

    return res.json({

      success: true,

      complaint: data

    });

  }

  catch (err) {

    console.log(err);

    return res.json({

      success: false,

      msg: "Server Error"

    });

  }

});
 routes.get("/pending", async (req, res) => {
  try {
    const data = await Complaint.find({ status: "Pending" })
      .populate("college", "name")
      .populate("session", "name")
      .populate("complaintType", "name");

    return res.json({
      complaint: data,
    });
  } catch (err) {
    console.log(err);
    return res.json({ msg: "Server Error" });
  }
});


routes.get("/notprocessed", async (req, res) => {
  try {
    const data = await Complaint.find({ status: "Not Processed" })
      .populate("college", "name")
      .populate("session", "name")
      .populate("complaintType", "name");

    return res.json({
      complaint: data,
    });
  } catch (err) {
    console.log(err);
    return res.json({ msg: "Server Error" });
  }
});


routes.get("/closed", async (req, res) => {
  try {
    const data = await Complaint.find({ status: "Closed" })
      .populate("college", "name")
      .populate("session", "name")
      .populate("complaintType", "name");

    return res.json({
      complaint: data,
    });
  } catch (err) {
    console.log(err);
    return res.json({ msg: "Server Error" });
  }
});
// ==========================
// Update Complaint Status
// ==========================
routes.patch("/:id", async (req, res) => {

  try {

    const { id } = req.params;
    const { status } = req.body;

    await Complaint.findByIdAndUpdate(id, {
      status,
    });

    return res.json({
      msg: "Complaint Status Updated Successfully",
    });

  } catch (err) {

    console.log(err);

    return res.json({
      msg: "Server Error",
    });

  }

});

// ==========================
// Delete Complaint
// ==========================

routes.delete("/:id", async (req, res) => {

  try {

    const { id } = req.params;

    await Complaint.findByIdAndDelete(id);

    return res.json({
      msg: "Complaint Deleted Successfully",
    });

  } catch (err) {

    console.log(err);

    return res.json({
      msg: "Server Error",
    });

  }

});
// ==========================
// My Pending Complaints
// ==========================

routes.get("/my/pending/:studentName", async (req, res) => {

  try {

    const data = await Complaint.find({

      studentName: req.params.studentName,

      status: "Pending"

    })

    .populate("college", "name")
    .populate("session", "name")
    .populate("complaintType", "name");

    return res.json({

      success: true,

      complaint: data

    });

  } catch (err) {

    console.log(err);

    return res.json({

      success: false,

      msg: "Server Error"

    });

  }

});

// ==========================
// My Closed Complaints
// ==========================

routes.get("/my/closed/:studentName", async (req, res) => {

  try {

    const data = await Complaint.find({

      studentName: req.params.studentName,

      status: "Closed"

    })

    .populate("college", "name")
    .populate("session", "name")
    .populate("complaintType", "name");

    return res.json({

      success: true,

      complaint: data

    });

  } catch (err) {

    console.log(err);

    return res.json({

      success: false,

      msg: "Server Error"

    });

  }

});
// ==========================
// User Dashboard Stats
// ==========================

routes.get("/user-dashboard/:studentName", async (req, res) => {

  try {

    const { studentName } = req.params;

    const totalComplaints = await Complaint.countDocuments({
      studentName
    });

    const pendingComplaints = await Complaint.countDocuments({
      studentName,
      status: "Pending"
    });

    const closedComplaints = await Complaint.countDocuments({
      studentName,
      status: "Closed"
    });

    res.json({
      success: true,
      totalComplaints,
      pendingComplaints,
      closedComplaints
    });

  } catch (err) {

    console.log(err);

    res.status(500).json({
      success: false,
      msg: "Server Error"
    });

  }

});
module.exports = routes;