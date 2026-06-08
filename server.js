const express = require("express");
const cors = require("cors");
require("dotenv").config();

const sequelize = require("./config/db");

// models init
require("./models/User");
require("./models/Course");
require("./models/Enrollment");
require("./models/Task");
require("./models/TaskSubmission");
require("./models/Attendance");

const app = express();

app.use(cors());
app.use(express.json());


app.use("/api/auth", require("./routes/authRoutes"));
app.use("/api/users", require("./routes/userRoutes"));
app.use("/api/courses", require("./routes/courseRoutes"));
app.use("/api/enrollments", require("./routes/enrollmentRoutes"));
app.use("/api/tasks", require("./routes/taskRoutes"));
app.use("/api/task-submissions", require("./routes/taskSubmissionRoutes"));
app.use("/api/attendance", require("./routes/attendanceRoutes"));

sequelize.sync().then(() => {
  console.log("MySQL Connected");
  app.listen(3000, () => console.log("Server running"));
});