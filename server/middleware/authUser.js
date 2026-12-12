const jwt = require("jsonwebtoken");

const authUser = (req, res, next) => {
  try {

    const authHeader = req.headers.authorization;

    if (!authHeader) {
      return res.status(401).json({
        success: false,
        msg: "No Token Found",
      });
    }

    // Expected format: Bearer <token>
    const token = authHeader.startsWith("Bearer ")
      ? authHeader.split(" ")[1]
      : authHeader;

    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "grs_secret"
    );

    req.user = decoded;

    next();

  } catch (err) {

    console.log(err);

    return res.status(401).json({
      success: false,
      msg: "Invalid Token",
    });

  }
};

module.exports = authUser;