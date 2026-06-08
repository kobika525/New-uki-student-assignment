const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Enrollment = sequelize.define("Enrollment", {
  studentId: DataTypes.INTEGER,
  courseId: DataTypes.INTEGER,
  enrollmentDate: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
  status: { type: DataTypes.STRING, defaultValue: "active" },
});

module.exports = Enrollment;