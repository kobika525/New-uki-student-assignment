const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const TaskSubmission = sequelize.define("TaskSubmission", {
  studentId: DataTypes.INTEGER,
  taskId: DataTypes.INTEGER,
  courseId: DataTypes.INTEGER,
  submissionText: DataTypes.TEXT,
  submissionLink: DataTypes.STRING,
  submittedDate: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  marks: DataTypes.INTEGER,
  feedback: DataTypes.TEXT,
  resultStatus: {
    type: DataTypes.STRING,
    defaultValue: "Submitted",
  },
});

module.exports = TaskSubmission;