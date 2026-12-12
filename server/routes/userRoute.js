const express = require("express");
const routes = express.Router();

const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const authAdmin = require("../middleware/authAdmin");
const User = require("../models/User");
const authUser = require("../middleware/authUser");
const sendEmail = require('../utils/sendEmail')

// ==========================
// User Register
// ==========================
routes.post("/register", async (req, res) => {

  try {

    const {
      fullName,
      fatherName,
      email,
      mobile,
      gender,
      dob,
      password,
      college,
      session,
      course,
      enrollement,
      address,
    } = req.body;

    if (
      !fullName ||
      !fatherName ||
      !email ||
      !mobile ||
      !gender ||
      !dob ||
      !password ||
      !college ||
      !session ||
      !course ||
      !enrollement ||
      !address
    ) {

      return res.json({
        success: false,
        msg: "Please Enter All Fields",
      });

    }

    const checkEmail = await User.findOne({ email });

    if (checkEmail) {

      return res.json({
        success: false,
        msg: "Email Already Exists",
      });

    }

    const hashPassword = await bcrypt.hash(password, 10);

    const user = new User({

      fullName,
      fatherName,
      email,
      mobile,
      gender,
      dob,
      password: hashPassword,
      college,
      session,
      course,
      enrollement,
      address,

    });

    await user.save();

    console.log("Saved User :", user);

    const users = await User.find();

    console.log("All Users :", users);

    // return 
    res.json({

      success: true,
      msg: "Registration Successful",

    });

    // .......................
    const msg = ` Dear ${name} you are registered successfilly on grievence redarssal portal if LNMU. `;
    setTimeout(() => {
      sendEmail(email, 'Registration at Grivance Redressal system of LNMU', msg)
    }, 100)
    // .................

  }

  catch (err) {

    console.log(err);

    return res.json({

      success: false,
      msg: "Server Error",

    });

  }

});
// ==========================
// User Login
// ==========================
routes.post("/login", async (req, res) => {

  try {

    const { email, password } = req.body;

    if (!email || !password) {

      return res.json({
        success: false,
        msg: "Please Enter Email and Password",
      });

    }

    console.log("Searching Email:", email);

    const user = await User.findOne({ email });

    console.log("User Found:", user);

    if (!user) {

      return res.json({
        success: false,
        msg: "User Not Found",
      });

    }

    const checkPassword = await bcrypt.compare(
      password,
      user.password
    );

    console.log("Password Match:", checkPassword);

    if (!checkPassword) {

      return res.json({
        success: false,
        msg: "Invalid Password",
      });

    }

    // JWT Token
    const token = jwt.sign(
      {
        id: user._id,
        email: user.email,
      },
      process.env.JWT_SECRET || "grs_secret",
      {
        expiresIn: "7d",
      }
    );

    return res.json({
      success: true,
      msg: "Login Successful",
      token,
      user,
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

// ==========================
// Get Logged In User
// ==========================
routes.get("/profile", authUser, async (req, res) => {

  try {

    const user = await User.findById(req.user.id)
      .populate("college")
      .populate("session");

    if (!user) {

      return res.json({
        success: false,
        msg: "User Not Found",
      });

    }

    return res.json({

      success: true,
      user,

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
// ==========================
// Change Password
// ==========================
routes.post("/change-password", authUser, async (req, res) => {

  try {

    const {
      currentPassword,
      newPassword,
      confirmPassword,
    } = req.body;

    if (
      !currentPassword ||
      !newPassword ||
      !confirmPassword
    ) {

      return res.json({
        success: false,
        msg: "Please Enter All Fields",
      });

    }

    if (newPassword !== confirmPassword) {

      return res.json({
        success: false,
        msg: "New Password and Confirm Password do not match",
      });

    }

    const user = await User.findById(req.user.id);

    if (!user) {

      return res.json({
        success: false,
        msg: "User Not Found",
      });

    }

    const checkPassword = await bcrypt.compare(
      currentPassword,
      user.password
    );

    if (!checkPassword) {

      return res.json({
        success: false,
        msg: "Current Password is Incorrect",
      });

    }

    const hashPassword = await bcrypt.hash(
      newPassword,
      10
    );

    user.password = hashPassword;

    await user.save();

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
// ==========================
// Update User Profile
// ==========================

routes.put("/update-profile", authUser, async (req, res) => {

  try {

    const {
      fullName,
      fatherName,
      mobile,
      gender,
      dob,
      college,
      session,
      course,
      enrollement,
      address,
    } = req.body;

    const user = await User.findByIdAndUpdate(

      req.user.id,

      {
        fullName,
        fatherName,
        mobile,
        gender,
        dob,
        college,
        session,
        course,
        enrollement,
        address,
      },

      {
        new: true,
      }

    );

    return res.json({

      success: true,

      msg: "Profile Updated Successfully",

      user,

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

// GET ALL USERS (ADMIN ONLY)
routes.get("/admin/all", authAdmin, async (req, res) => {
  try {
    const users = await User.find()
      .select("-password")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      users,
    });
  } catch (error) {
    console.error("Get All Users Error:", error);

    return res.status(500).json({
      success: false,
      msg: "Unable to fetch users",
    });
  }
});

// GET BLOCKED USERS (ADMIN ONLY)
routes.get("/admin/blocked", authAdmin, async (req, res) => {
  try {
    const users = await User.find({ status: "blocked" })
      .select("-password")
      .sort({ createdAt: -1 });

    return res.status(200).json({
      success: true,
      users,
    });
  } catch (error) {
    console.error("Get Blocked Users Error:", error);

    return res.status(500).json({
      success: false,
      msg: "Unable to fetch blocked users",
    });
  }
});

// BLOCK / UNBLOCK USER (ADMIN ONLY)
routes.patch("/admin/block/:id", authAdmin, async (req, res) => {
  try {
    const { status } = req.body;

    if (!["active", "blocked"].includes(status)) {
      return res.status(400).json({
        success: false,
        msg: "Invalid user status",
      });
    }

    const user = await User.findByIdAndUpdate(
      req.params.id,
      { status },
      {
        new: true,
        runValidators: true,
      }
    ).select("-password");

    if (!user) {
      return res.status(404).json({
        success: false,
        msg: "User Not Found",
      });
    }

    return res.status(200).json({
      success: true,
      msg: status === "blocked"
        ? "User Blocked Successfully"
        : "User Unblocked Successfully",
      user,
    });
  } catch (error) {
    console.error("Update User Status Error:", error);

    return res.status(500).json({
      success: false,
      msg: "Unable to update user status",
    });
  }
});
module.exports = routes;