const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Attendance = sequelize.define("Attendance", {
  studentId: DataTypes.INTEGER,
  courseId: DataTypes.INTEGER,
  date: DataTypes.DATEONLY,
  status: DataTypes.STRING,
  remarks: DataTypes.STRING,
});

module.exports = Attendance;