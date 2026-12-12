
// // const express=require('express')
// // const dotenv=require('dotenv')
// // dotenv.config();//.env config
// // const mongoDB = require('./config/db')
// // const app =express()//server call
// // const PORT= process.env.PORT ||3000
// // app.use(express.json())
// // mongoDB(); //db call
// // // api started
// // app.use('/api/admin',require('./routes/adminRoute'))
// // // api ended
// // app.listen(PORT,()=>{
// //     console.log("server is running on http://localhost:5000");
// // })


// const express = require("express");
// const dotenv = require("dotenv");
// const cors = require("cors");
// dotenv.config();
// const mongoDB = require("./config/db");
// const app = express();
// const PORT = process.env.PORT || 3000;
// // Middleware
// app.use(cors());
// app.use(express.json());
// // Database
// mongoDB();
// // Routes
// app.use("/api/admin", require("./routes/adminRoute"));
// app.use("/api/college", require("./routes/CollegeRoute"));
// app.use("/api/session", require("./routes/sessionRoute"));
// app.use("/api/complain", require("./routes/complainRoute")); // Agar file bani hai to
// app.use("/api/complaint", require("./routes/ComplaintRoute"));
// app.use("/api/user", require("./routes/userRoute"));
// // app.use("/api/discussion", require("./routes/discussionRoute"));
// app.use("/api/discussion", require("./routes/discussionRoute"));
// app.use("/api/dashboard", require("./routes/dashboardRoute"));
// // Server Start
// app.listen(PORT, () => {
//   console.log(`Server is running on http://localhost:${PORT}`);
// });


const express = require("express");
const dotenv = require("dotenv");
const cors = require("cors");

dotenv.config();

const mongoDB = require("./config/db");
const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Database
mongoDB();

// Routes
app.use("/api/admin", require("./routes/adminRoute"));
app.use("/api/college", require("./routes/CollegeRoute"));
app.use("/api/session", require("./routes/sessionRoute"));
app.use("/api/complain", require("./routes/complainRoute"));
app.use("/api/complaint", require("./routes/ComplaintRoute"));
app.use("/api/user", require("./routes/userRoute"));
app.use("/api/discussion", require("./routes/discussionRoute"));
app.use("/api/dashboard", require("./routes/dashboardRoute"));

// Server Start
app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});


