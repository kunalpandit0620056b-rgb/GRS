const express = require("express");
const routes = express.Router();

const College = require("../models/College");

// ==========================================
// Register College
// ==========================================

routes.post("/register", async (req, res) => {
  try {

    const { name, description } = req.body;

    if (!name || !description) {
      return res.json({
        msg: "Please Enter All Fields",
      });
    }

    const c = await College.findOne({ name });

    if (c) {
      return res.json({
        msg: "College Already Exists",
      });
    }

    const clg = new College({
      name,
      description,
      status: "active",
    });

    await clg.save();

    return res.json({
      msg: "College Registered Successfully",
    });

  } catch (er) {

    console.error(er);

    return res.json({
      msg: "Server Error",
    });

  }
});

// ==========================================
// Show All Colleges
// ==========================================

routes.get("/show", async (req, res) => {

  try {

    const data = await College.find({
      status: { $in: ["active", "inactive"] },
    });

    return res.json({
      msg: "Data Fetched Successfully",
      college: data,
    });

  } catch (er) {

    console.error(er);

    return res.json({
      msg: "Server Error",
    });

  }

});

// ==========================================
// Update College
// ==========================================

routes.put("/:id", async (req, res) => {

  try {

    const { id } = req.params;
    const { name, description } = req.body;

    await College.findByIdAndUpdate(id, {
      name,
      description,
    });

    return res.json({
      msg: "College Updated Successfully",
    });

  } catch (er) {

    console.error(er);

    return res.json({
      msg: "Server Error",
    });

  }

});

// ==========================================
// Delete College (Soft Delete)
// ==========================================

routes.delete("/:id", async (req, res) => {

  try {

    const { id } = req.params;

    await College.findByIdAndUpdate(id, {
      status: "delete",
    });

    return res.json({
      msg: "College Deleted Successfully",
    });

  } catch (er) {

    console.error(er);

    return res.json({
      msg: "Server Error",
    });

  }

});

// ==========================================
// Show Active Colleges
// ==========================================

routes.get("/active", async (req, res) => {

  try {

    const data = await College.find({
      status: "active",
    });

    return res.json({
      msg: "College Fetched Successfully",
      college: data,
    });

  } catch (er) {

    console.error(er);

    return res.json({
      msg: "Server Error",
    });

  }

});

// ==========================================
// Block / Unblock College
// ==========================================

routes.patch("/:id", async (req, res) => {

  try {

    const { id } = req.params;
    const { status } = req.body;

    await College.findByIdAndUpdate(id, {
      status,
    });

    return res.json({
      msg: "Status Updated Successfully",
    });

  } catch (er) {

    console.error(er);

    return res.json({
      msg: "Server Error",
    });

  }

});

module.exports = routes;