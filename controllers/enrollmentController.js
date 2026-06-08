const Enrollment = require("../models/Enrollment");

exports.enroll = async (req, res) => {
  const data = await Enrollment.create(req.body);
  res.json(data);
};

exports.getEnrollments = async (req, res) => {
  const data = await Enrollment.findAll();
  res.json(data);
};