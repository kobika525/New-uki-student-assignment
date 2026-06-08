const TaskSubmission = require("../models/TaskSubmission");

exports.submitTask = async (req, res) => {
  const data = await TaskSubmission.create(req.body);
  res.json(data);
};

exports.updateSubmission = async (req, res) => {
  await TaskSubmission.update(req.body, {
    where: { id: req.params.id },
  });

  res.json({ message: "Updated" });
};