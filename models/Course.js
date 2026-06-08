const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Course = sequelize.define("Course", {
  courseName: DataTypes.STRING,
  duration: DataTypes.STRING,
  instructorName: DataTypes.STRING,
  description: DataTypes.TEXT,
  status: { type: DataTypes.STRING, defaultValue: "active" },
});

module.exports = Course;