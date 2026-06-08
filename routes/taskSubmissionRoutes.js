const express = require("express");
const router = express.Router();

const taskSubmissionController = require("../controllers/taskSubmissionController");
const authMiddleware = require("../middleware/authMiddleware");

router.post("/", authMiddleware, taskSubmissionController.submitTask);

router.put("/:id", authMiddleware, taskSubmissionController.updateSubmission);

module.exports = router;