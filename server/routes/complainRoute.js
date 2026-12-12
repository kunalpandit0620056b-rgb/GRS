const express = require("express");
const routes = express.Router();

const Complain = require("../models/Complain");

// ==========================
// Register Complaint Type
// ==========================
routes.post("/register", async (req, res) => {
  try {
    const { name, description } = req.body;

    if (!name || !description) {
      return res.json({
        msg: "Please Enter All Fields",
      });
    }

    const c = await Complain.findOne({ name });

    if (c) {
      return res.json({
        msg: "Complaint Already Exists",
      });
    }

    const complaint = new Complain({
      name,
      description,
      status: "active",
    });

    await complaint.save();

    return res.json({
      msg: "Complaint Registered Successfully",
    });

  } catch (err) {

    console.log(err);

    return res.json({
      msg: "Server Error",
    });

  }
});

// ==========================
// Show All Complaint Types
// ==========================
routes.get("/show", async (req, res) => {
  try {

    const data = await Complain.find({
      status: { $in: ["active", "inactive"] },
    });

    return res.json({
      msg: "Data Fetched",
      complain: data,
    });

  } catch (err) {

    console.log(err);

    return res.json({
      msg: "Server Error",
    });

  }
});

// ==========================
// Update Complaint Type
// ==========================
routes.put("/:id", async (req, res) => {
  try {

    const { id } = req.params;
    const { name, description } = req.body;

    await Complain.findByIdAndUpdate(id, {
      name,
      description,
    });

    return res.json({
      msg: "Complaint Updated Successfully",
    });

  } catch (err) {

    console.log(err);

    return res.json({
      msg: "Server Error",
    });

  }
});

// ==========================
// Delete Complaint Type
// ==========================
routes.delete("/:id", async (req, res) => {
  try {

    const { id } = req.params;

    await Complain.findByIdAndUpdate(id, {
      status: "delete",
    });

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
// Active Complaint Types
// ==========================
routes.get("/active", async (req, res) => {
  try {

    const data = await Complain.find({
      status: "active",
    });

    return res.json({
      msg: "Complaint Fetched",
      complain: data,
    });

  } catch (err) {

    console.log(err);

    return res.json({
      msg: "Server Error",
    });

  }
});

// ==========================
// Block / Unblock
// ==========================
routes.patch("/:id", async (req, res) => {
  try {

    const { id } = req.params;
    const { status } = req.body;

    await Complain.findByIdAndUpdate(id, {
      status,
    });

    return res.json({
      msg: "Status Updated Successfully",
    });

  } catch (err) {

    console.log(err);

    return res.json({
      msg: "Server Error",
    });

  }
});

module.exports = routes;