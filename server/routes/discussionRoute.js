const express = require("express");
const routes = express.Router();

const Discussion = require("../models/discussion");

// ======================================
// Add Question
// ======================================

routes.post("/register", async (req, res) => {

  try {

    const {
      user,
      subject,
      question
    } = req.body;

    if (
      !user ||
      !subject ||
      !question
    ) {

      return res.json({
        success: false,
        msg: "Please Enter All Fields",
      });

    }

    const discussion = new Discussion({

      user,
      subject,
      question,

    });

    await discussion.save();

    return res.json({

      success: true,
      msg: "Question Submitted Successfully",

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

// ======================================
// Show All Questions
// ======================================

routes.get("/show", async (req, res) => {

  try {

    const data = await Discussion.find()

      .populate("user", "fullName email")

      .sort({

        createdAt: -1,

      });

    return res.json({

      success: true,
      discussion: data,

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

// ======================================
// Show My Questions
// ======================================

routes.get("/my/:id", async (req, res) => {

  try {

    const data = await Discussion.find({

      user: req.params.id,

    }).sort({

      createdAt: -1,

    });

    return res.json({

      success: true,
      discussion: data,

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

// ======================================
// Answer Question
// ======================================

routes.patch("/answer/:id", async (req, res) => {

  try {

    const { answer } = req.body;

    await Discussion.findByIdAndUpdate(

      req.params.id,

      {

        answer,
        status: "Answered",

      }

    );

    return res.json({

      success: true,
      msg: "Answer Submitted Successfully",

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

// ======================================
// Delete Question
// ======================================

routes.delete("/:id", async (req, res) => {

  try {

    await Discussion.findByIdAndDelete(req.params.id);

    return res.json({

      success: true,
      msg: "Deleted Successfully",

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

