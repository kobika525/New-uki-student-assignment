const { DataTypes } = require("sequelize");
const sequelize = require("../config/db");

const Task = sequelize.define("Task", {
  courseId: DataTypes.INTEGER,
  title: DataTypes.STRING,
  description: DataTypes.TEXT,
  dueDate: DataTypes.DATE,
  priority: DataTypes.STRING,
  status: { type: DataTypes.STRING, defaultValue: "open" },
});

module.exports = Task;