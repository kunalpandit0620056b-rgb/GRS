const express = require("express");
const routes = express.Router();
const jwt = require("jsonwebtoken");

const Admin = require("../models/Admin");

// ==========================
// Test Route
// ==========================
routes.get("/test", (req, res) => {
  res.send("Admin Route Working");
});

// ==========================
// Admin Register
// ==========================
routes.post("/register", async (req, res) => {
  try {
    const { name, email, password } = req.body;

    if (!email || !password) {
      return res.json({
        msg: "Please Enter All Fields",
      });
    }

    // Only One Admin Allowed
    const isExist = await Admin.countDocuments();

    if (isExist > 0) {
      return res.json({
        msg: "Admin Already Registered",
      });
    }

    // Check Email
    const user = await Admin.findOne({ email });

    if (user) {
      return res.json({
        msg: "Email Already Registered",
      });
    }

    // Create Admin
    const admin = new Admin({
      name,
      email,
      password,
    });

    await admin.save();

    return res.json({
      msg: "Admin Registered Successfully",
    });

  } catch (err) {

    console.log(err);

    return res.json({
      msg: "Admin Registration Failed",
    });

  }
});

// ==========================
// Admin Login
// ==========================
routes.post("/login", async (req, res) => {

  try {

    const { email, password } = req.body;

    if (!email || !password) {
      return res.json({
        msg: "Please Enter Email and Password",
      });
    }

    const user = await Admin.findOne({ email });

    if (!user) {
      return res.json({
        msg: "Email Not Found",
      });
    }

    if (user.password !== password) {
      return res.json({
        msg: "Password is Incorrect",
      });
    }

    const token = jwt.sign(
      {
        id: user._id,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "1d",
      }
    );

    return res.json({
      msg: "success",
      token: token,
      adminId: user._id,
      name: user.name,
      email: user.email,
    });

  } catch (err) {

    console.log(err);

    return res.json({
      msg: "Server Error",
    });

  }

});
// ==========================
// Admin Change Password
// ==========================
routes.patch("/change-password", async (req, res) => {

  try {

    const {
      adminId,
      oldPassword,
      newPassword
    } = req.body;

    if (!adminId || !oldPassword || !newPassword) {

      return res.json({

        success: false,
        msg: "Please Fill All Fields",

      });

    }

    const admin = await Admin.findById(adminId);

    if (!admin) {

      return res.json({

        success: false,
        msg: "Admin Not Found",

      });

    }

    if (admin.password !== oldPassword) {

      return res.json({

        success: false,
        msg: "Old Password Incorrect",

      });

    }

    admin.password = newPassword;

    await admin.save();

    return res.json({

      success: true,
      msg: "Password Changed Successfully",

    });

  }

  catch (err) {

    console.log(err);

    return res.json({

      success: false,
      msg: "Server Error",

    });

  }

});
module.exports = routes;