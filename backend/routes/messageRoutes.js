const express = require("express");
const router = express.Router();

const {
  createMessage,
  getMessages,
  deleteMessage,
} = require("../controllers/messageController");

const auth = require("../middleware/auth");

// Public Route
router.post("/", createMessage);

// Protected Routes
router.get("/", auth, getMessages);

router.delete("/:id", auth, deleteMessage);

module.exports = router;